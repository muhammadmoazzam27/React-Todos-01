import { Col, Row, Typography } from "antd"

const { Paragraph } = Typography

const Copyright = () => {

  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark py-3">
    <div className="container">
      <Row>
        <Col span={24} className="text-center">
        <Paragraph className="mb-0 text-light"> &copy; {year}. All Rights Reserved. </Paragraph>
        </Col>
      </Row>
    </div>
    </footer>
  )
}

export default Copyright