import { Alert, Button, Col, Container, Row } from 'react-bootstrap'
import { LinkWithQuery } from '@/components/LinkWithQuery'

const SubmitPage = (): JSX.Element => (
  <Container>
    <Row className="justify-content-center">
      <Col xs={12} lg={8}>
        <h1>Submit Proof-of-Ink</h1>
        <p>Share evidence of your tattoo with the Society for review.</p>
        <Alert variant="info">
          <h2 className="h5">Website uploads are coming soon</h2>
          <p id="poi-upload-status">
            Direct photo and video uploads are not available yet. This page does not collect or upload files.
          </p>
          <Button disabled aria-describedby="poi-upload-status">Upload Proof-of-Ink</Button>
        </Alert>
        <h2 className="h4">How to submit now</h2>
        <ol>
          <li>
            Read the <LinkWithQuery to="/explore/poi/rules">Proof-of-Ink rules</LinkWithQuery>
            {' '}before preparing your evidence.
          </li>
          <li>
            Follow the <LinkWithQuery to="/guide">Cyborg Guide</LinkWithQuery> for the existing Society review process.
          </li>
          <li>Ask the Society reviewers how to share your photo or video and associate it with your account.</li>
        </ol>
        <p>Only share evidence you consent to publish. Gallery photos are public and stored on IPFS.</p>
        <p>Submitting evidence does not automatically approve membership or cast a vote.</p>
        <LinkWithQuery to="/explore/poi/gallery">View the Proof-of-Ink gallery</LinkWithQuery>
      </Col>
    </Row>
  </Container>
)

export { SubmitPage }
