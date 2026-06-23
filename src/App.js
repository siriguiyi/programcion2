
/*
https://notepad.pw/fetch01
npm o npx create-react-app nombredel proyecto
cd nombredel proyecto
npm o npx start

*/

import { useState, useEffect } from 'react';

function App() {

  const [articulos, setArticulos] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        return response.json()
      })
      .then((articulos) => {
        setArticulos(articulos)
      })
  }, [])

  
const thStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  fontSize: "16px",
};

const tdStyle = {
  padding: "10px",
  border: "1px solid #ddd",
};
  return (
    <center>
  <div style={{ marginTop: "20px" }}>
    <table
      style={{
        borderCollapse: "collapse",
        width: "90%",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        borderRadius: "10px",
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <thead>
        <tr style={{ backgroundColor: "#1e3a8a", color: "white" }}>
          <th style={thStyle}>Código</th>
          <th style={thStyle}>Nombre</th>
          <th style={thStyle}>Usuario</th>
          <th style={thStyle}>Correo</th>
          <th style={thStyle}>Teléfono</th>
          <th style={thStyle}>Dirección</th>
          <th style={thStyle}>Casa</th>
        </tr>
      </thead>

      <tbody>
        {articulos.map((art) => {
          return (
            <tr
              key={art.id}
              style={{
                textAlign: "center",
                backgroundColor: art.id % 2 === 0 ? "#f8fafc" : "#ffffff",
              }}
            >
              <td style={tdStyle}>{art.id}</td>
              <td style={tdStyle}>{art.name}</td>
              <td style={tdStyle}>{art.username}</td>
              <td style={tdStyle}>{art.email}</td>
              <td style={tdStyle}>{art.phone}</td>
              <td style={tdStyle}>{art.address.street}</td>
              <td style={tdStyle}>{art.address.suite}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
</center>
  );
}

export default App