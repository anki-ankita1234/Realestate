
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth"

import { auth, db } from "../../firebase"

import {
  doc,
  getDoc,
  setDoc
} from "firebase/firestore"

import { toast } from "react-toastify"
import AuthService from "./AuthService"
import { UserModel } from "../model/Usermodel"

const dbPath = "users"

class UserService {

  // LOGIN
  async Login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      )

      const uid = userCredential.user.uid

      const userDoc = await getDoc(
        doc(db, dbPath, uid)
      )

      if (!userDoc.exists()) {
        throw new Error(
          "Firestore mein user ka data nahi mila."
        )
      }

      const userData = userDoc.data()

      if (userData.userType === undefined) {
        throw new Error(
          "User type Firestore mein missing hai."
        )
      }

      AuthService.setData(userData, uid)

      return Number(userData.userType)

    } catch (error) {
      console.error("Login Error:", error)
      throw error
    }
  }

  // REGISTER
  async Register(data) {
    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          data.email.trim(),
          data.password
        )

      const uid = userCredential.user.uid

      const obj = new UserModel()

      obj.name = data.name
      obj.email = data.email.trim()
      obj.contact = data.contact
      obj.profile = data.profile || ""
      obj.address = data.address

      const userData = {
        ...obj,
        userType: 2
      }

      await setDoc(
        doc(db, dbPath, uid),
        userData
      )

      AuthService.setData(userData, uid)

      return 1

    } catch (error) {
      console.error("Register Error:", error)
      toast.error(error.message)

      return 0
    }
  }
}

export default new UserService()
