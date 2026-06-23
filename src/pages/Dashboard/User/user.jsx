import { Col, Divider, Row, Typography } from "antd"
import Navbar from "../../../components/Header/Navbar"
import Copyright from "../../../components/Footer/Copyright"
import { useAuthContext } from "../../../context/Auth"

const { Title } = Typography

const User = () => {

  const {user} = useAuthContext()
  
  return (
    <>
      <Navbar />
      <main>
        <div className="container">
          <Row>
            <Col span={24} className="text-center">
              <Title level={2} className="mb-0 py-3">User Dashboard</Title>
              <Divider />
            </Col>
            <Col span={24}>
              <Title level={4}>Full Name : {user.fullName} </Title>
              <Title level={4}>Email : {user.email} </Title>
              <Title level={4}>Status : {user.status} </Title>
              <Title level={4}>Role : {user.role} </Title>
            </Col>
          </Row>
        </div>
      </main>
      <Copyright />
    </>
  )
}

export default User