import { Box, CircularProgress, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import UseEmpleado from "../data/UseEmpleado";

function EmpleadoTable() {

    const dataArray = UseEmpleado();
    const baseData = dataArray.props.children[0];
     const loading = dataArray.props.children[1];
     const newData = dataArray.props.children[2];
     const editDialog = dataArray.props.children[3];
    return (
        <>
        <Box sx={{display: "flex", justifyContent:"center", width: "100%", px:2, marginTop:"20px"}}>
            <Box Box sx={{width:"90%", maxWidth:1000, mt:4}}>

            <Typography variant="h5" gutterBottom>Listado de Empleados</Typography>

            <div style={{overflow: 'auto', marginTop: '90px'}}>
                {newData}
                <Paper>
                    {loading ? (
                        <Box>
                            <CircularProgress sx={{marginTop: "30px"}}/>
                        </Box>
                    ):(
                        <Table sx={{marginTop: "30px"}}>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nombre</TableCell>
                                    <TableCell>Correo</TableCell>
                                    <TableCell>Telefono</TableCell>
                                    <TableCell>Cargo</TableCell>
                                    <TableCell>Acciones</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {baseData.length === 0 ?(
                                    <TableRow>
                                        <TableCell colSpan={6} align="center"> No hay datos de clientes</TableCell>
                                    </TableRow>
                                ): (
                                    baseData.map((e) =>(
                                        <TableRow key={e.id}>
                                            <TableCell>{e.nombre}</TableCell>
                                            <TableCell>{e.correo}</TableCell>
                                            <TableCell>{e.telefono}</TableCell>
                                            <TableCell>{e.cargo}</TableCell>
                                            <TableCell>{e.action}</TableCell>

                                        </TableRow>
                                    ))
                                )
                                }
                            </TableBody>

                        </Table>
                    )}
                    {editDialog}
                </Paper>
            </div>
            </Box>
        </Box>
        </>
    )
}   

export default EmpleadoTable;