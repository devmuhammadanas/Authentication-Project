import React, { useState } from 'react'
import { useAuthContext } from '../../../Context/Index'
import { Button, message, Space } from 'antd'
import { doc, setDoc } from 'firebase/firestore'
import { firestore } from '../../../Config/FireBaseConfig'

const Hero = () => {

  const [activeIsLoding, setActiveIsLoding] = useState(false)
  const [inactiveIsLoding, setInactiveIsLoding] = useState(false)

  const { user, } = useAuthContext()

  // const handleActiveStatus = async (status) => {
  //   setActiveIsLoding(true)
  //   try {
  //     // const docRef = await addDoc(collection(firestore, "users"), userData); for only add data
  //     await setDoc(doc(firestore, "users", user.uid), { status: status }, { merge: true });
  //     message.success('status SuccessFully Active')
  //   } catch (e) {
  //     console.error("Error adding document: ", e);
  //   } finally {
  //     setActiveIsLoding(false)
  //   }

  // }


  // const handleInactiveStatus = async (status) => {
  //   setInactiveIsLoding(true)
  //   try {
  //     // const docRef = await addDoc(collection(firestore, "users"), userData); for only add data
  //     await setDoc(doc(firestore, "users", user.uid), { status: status }, { merge: true });
  //     message.success('status SuccessFully InActive')
  //   } catch (e) {
  //     console.error("Error adding document: ", e);
  //   } finally {
  //     setInactiveIsLoding(false)
  //   }

  // }
  return (
    <div>
      <div className="container text-center">
        <h1>This is home Page</h1>
        <br />
        <br />
        <h3>User Name: {user.fullname}</h3>
        <h3>User Email: {user.email}</h3>
        <h3>User id: {user.uid}</h3>
        <h3>User Status: {user.status}</h3>
        {/* <Space>
          <Button loading={activeIsLoding} onClick={() => handleActiveStatus('Active')} type='primary'>Active</Button>
          <Button loading={inactiveIsLoding} onClick={() => handleInactiveStatus('InActive')} type='primary'>Inactive</Button>
        </Space> */}
      </div>
    </div>
  )
}

export default Hero