import React, {useState} from 'react'
import NpmFormStudent from './NpmFormStudent';


export default function NpmListStudent() {
    // mock data
    const studentsInit = [
        { id: 1, name: "Nguyễn Văn Quang", age: 21 },
        { id: 2, name: "Phan Văn Hòa", age: 21 },
        { id: 3, name: "Nguyễn Quang Nam", age: 21 },
        { id: 4, name: "Trần Đăng Dương", age: 21 },
        { id: 5, name: "Lê Quốc Việt", age: 21 }
    ];
    // state
    const [students, setStudent] = useState(studentsInit)

    // add
    const handleSubmit = (param)=>{
        console.log("param:",param);
        
        const newStudents = [...students, param];
        setStudent(newStudents)

        
    }

  return (
    <div>
        <h2>DANH SÁCH SINH VIÊN</h2>
        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Age</th>
                </tr>
            </thead>
            <tbody>
                {
                    students.map((stud, index)=>{
                        return (
                            <tr>
                                <td>{stud.id}</td>
                                <td>{stud.name}</td>
                                <td>{stud.age}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>

        <NpmFormStudent onSubmit={handleSubmit}/>
    </div>
  )
}