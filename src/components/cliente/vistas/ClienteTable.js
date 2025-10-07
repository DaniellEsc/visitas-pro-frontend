import { Box, CircularProgress, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { data, useNavigate } from "react-router-dom";
import UseCliente from "../data/UseCliente";

import EditIcon from '@mui/icons-material/Edit';


function ClienteTable() {

    const navigate = useNavigate();
    const dataArray = UseCliente();
    const baseData = dataArray.props.children[0];
    const loading = dataArray.props.children[1];
    const newData = dataArray.props.children[2];
    const editDialog = dataArray.props.children[3];


    return (
        <>
        <Box sx={{display: "flex", justifyContent:"center", width: "100%", px:2, marginTop:"20px"}}>
            <Box Box sx={{width:"90%", maxWidth:1000, mt:4}}>
                <Typography variant="h5" gutterBottom>Listado de CLientes</Typography>

                <div style={{overflow: 'auto', marginTop: '90px'}}>
                    {newData}

                    <Paper>
                        {loading ? (
                            <Box>
                                <CircularProgress sx={{marginTop: "30px"}}/>
                            </Box>
                        ):
                        (
                            <Table sx={{marginTop: "30px"}}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Nombre</TableCell>
                                        <TableCell>Apellido</TableCell>
                                        <TableCell>Cedula</TableCell>
                                        <TableCell>Telefono</TableCell>
                                        <TableCell>Direccion</TableCell>
                                        <TableCell>Acciones</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {baseData.length === 0 ?(
                                    <TableRow>
                                        <TableCell colSpan={6} align="center"> No hay datos de clientes</TableCell>
                                    </TableRow>
                                    ):
                                        baseData.map((c) => (
                                    <TableRow key={c.id}>
                                        <TableCell>{c.nombre}</TableCell>
                                        <TableCell>{c.apellido}</TableCell>
                                        <TableCell>{c.cedula}</TableCell>
                                        <TableCell>{c.telefono}</TableCell>
                                        <TableCell>{c.direccion}</TableCell>
                                        <TableCell>{c.action}</TableCell>

                                    </TableRow>
                                        ))
                                    }
                                </TableBody>

                            </Table>
                        )
                        }
                        {editDialog}
                    </Paper>

                </div>

            </Box>
        </Box>
        
        </>
    )  
}

export default ClienteTable;