import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../../../config/firebase-config";

// Get the collection reference from DB...
const employeeCollectionRef = collection(db, "Employees")

// Get all the employees
const getEmployees = () => {
    const employeeList = getDocs(employeeCollectionRef)
    return employeeList;
}

// this method is used to get single employee
const getEmployee = (id) => {
    const employeeDoc = doc(db, "Employees", id)
    return employeeDoc
}

// Add an employee
const addEmployee = (newEmp) => {
    return addDoc(employeeCollectionRef, newEmp)
}

// Update an employee
const updateEmployee = async (id, employeeUpdates) => {
    try {
        const employeeDoc = doc(db, "Employees", id)
        await updateDoc(employeeDoc, employeeUpdates)
    }
    catch (error) {
        console.log("Error updating employee: ", error)
    }
}

// Delete an employee
const deleteEmployee = (id) => {
    const employeeDoc = doc(db, "Employees", id)
    return deleteDoc(employeeDoc)
}

const CRUD_OP = {
    getEmployees,
    getEmployee,
    addEmployee,
    updateEmployee,
    deleteEmployee
}
export default CRUD_OP;