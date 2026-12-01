'use strict'

const fs = require('fs')
const path = require('path')
const noopServiceWorkerMiddleware = require('react-dev-utils/noopServiceWorkerMiddleware')
const ignoredFiles = require('react-dev-utils/ignoredFiles')
const redirectServedPath = require('react-dev-utils/redirectServedPathMiddleware')
const paths = require('./paths')
const getHttpsConfig = require('./getHttpsConfig')

const host = process.env.HOST || '0.0.0.0'
const sockHost = process.env.WDS_SOCKET_HOST
const sockPath = process.env.WDS_SOCKET_PATH // default: '/ws'
const sockPort = process.env.WDS_SOCKET_PORT

function getServerConfig() {
  const httpsConfig = getHttpsConfig()

  if (!httpsConfig) {
    return {}
  }

  if (httpsConfig === true) {
    return { server: 'https' }
  }

  return {
    server: {
      type: 'https',
      options: {
        key: httpsConfig.key,
        cert: httpsConfig.cert
      }
    }
  }
}

function getProxyConfig(target) {
  if (!target) {
    return undefined
  }
  if (typeof target !== 'string' || !/^https?:\/\//.test(target)) {
    throw new Error('When specified, "proxy" in package.json must be an HTTP(S) URL.')
  }

  return [
    {
      target,
      pathFilter: (pathname, req) => {
        if (req.method !== 'GET') {
          return true
        }
        const publicPath = pathname.startsWith(paths.publicUrlOrPath)
          ? pathname.slice(paths.publicUrlOrPath.length)
          : pathname
        const isPublicFile = fs.existsSync(path.resolve(paths.appPublic, publicPath.replace(/^\/+/, '')))
        const isSocket = !sockHost && pathname.startsWith(sockPath || '/ws')
        return !isPublicFile && !isSocket && Boolean(req.headers.accept && !req.headers.accept.includes('text/html'))
      },
      on: {
        proxyReq: (proxyReq) => {
          if (proxyReq.getHeader('origin')) {
            proxyReq.setHeader('origin', target)
          }
        }
      },
      secure: false,
      changeOrigin: true,
      ws: true,
      xfwd: true
    }
  ]
}

module.exports = function (proxy, allowedHost) {
  return {
    ...getServerConfig(),
    compress: true,
    hot: true,
    static: {
      directory: paths.appPublic,
      publicPath: paths.publicUrlOrPath.slice(0, -1),
      watch: {
        ignored: ignoredFiles(paths.appSrc)
      }
    },
    host,
    allowedHosts: !proxy || process.env.DANGEROUSLY_DISABLE_HOST_CHECK === 'true' ? 'all' : [allowedHost],
    client: {
      logging: 'none',
      overlay: {
        errors: true,
        warnings: false
      },
      webSocketURL: {
        hostname: sockHost,
        pathname: sockPath,
        port: sockPort
      }
    },
    historyApiFallback: {
      disableDotRule: true,
      index: paths.publicUrlOrPath
    },
    proxy: getProxyConfig(proxy),
    setupMiddlewares: (middlewares, devServer) => {
      if (fs.existsSync(paths.proxySetup)) {
        require(paths.proxySetup)(devServer.app)
      }

      middlewares.push({
        name: 'redirect-served-path',
        middleware: redirectServedPath(paths.publicUrlOrPath)
      })
      middlewares.push({
        name: 'noop-service-worker',
        middleware: noopServiceWorkerMiddleware(paths.publicUrlOrPath)
      })

      return middlewares
    }
  }
}
