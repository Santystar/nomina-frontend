// // src/components/EmpleadoList.jsx
// import React from "react";

// const EmpleadoList = ({ empleados, onEditar, onEliminar }) => {
//   return (
//     <div className="tabla-container">
//       <h3>Lista de Empleados</h3>
//       <table className="tabla-empleados">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Nombre</th>
//             <th>Apellido</th>
//             <th>Identificación</th>
//             <th>Cargo</th>
//             <th>Salario Base</th>
//             <th>Fecha Ingreso</th>
//             <th>ID Cargo</th>
//             <th>ID Departamento</th>
//             <th>Departamento</th>
//             <th>Acciones</th>
//           </tr>
//         </thead>
//         <tbody>
//           {empleados.map((emp) => (
//             <tr key={emp.id_empleado}>
//               <td>{emp.id_empleado}</td>
//               <td>{emp.nombre}</td>
//               <td>{emp.apellido}</td>
//               <td>{emp.identificacion}</td>
//               <td>{emp.nombre_cargo || emp.cargo}</td>
//               <td>${emp.salario_base}</td>
//               <td>{emp.fecha_ingreso?.split("T")[0]}</td>
//               <td>{emp.id_cargo}</td>
//               <td>{emp.id_departamento}</td>
//               <td>{emp.nombre_departamento}</td>
//               <td>
//                 <button className="btn editar" onClick={() => onEditar(emp)}>
//                   Editar
//                 </button>
//                 <button
//                   className="btn eliminar"
//                   onClick={() => onEliminar(emp.id_empleado)}
//                 >
//                   Eliminar
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default EmpleadoList;
