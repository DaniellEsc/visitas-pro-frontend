import { Box, CircularProgress, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import UseVisita from "../data/UseVisita";

function  VisitaTable() {

    const dataArray = UseVisita();
    const baseData = dataArray.props.children[0];
    const loading = dataArray.props.children[1];
    const newData = dataArray.props.children[2];
    const editDialog = dataArray.props.children[3];

     
    return (
        <>
        <Box sx={{display: "flex", justifyContent:"center", width: "100%", px:2, marginTop:"20px"}}>
            <Box Box sx={{width:"90%", maxWidth:1000, mt:4}}>
                <Typography variant="h5" gutterBottom>Listado de Visitas</Typography>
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
                                        <TableCell>Id</TableCell>
                                        <TableCell>Fecha</TableCell>
                                        <TableCell>Motivo</TableCell>
                                        <TableCell>Nombre del cliente</TableCell>
                                        <TableCell>Nombre del Empleado</TableCell>
                                        <TableCell>acciones</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {baseData.length === 0 ?(
                                        <TableRow>
                                            <TableCell colSpan={6} align="center"> No hay datos de clientes</TableCell>
                                        </TableRow>
                                    ):(
                                        baseData.map((v) =>(
                                            <TableRow key={v.id}>
                                            <TableCell>{v.id}</TableCell>
                                            <TableCell>{v.fecha}</TableCell>
                                            <TableCell>{v.observaciones}</TableCell>
                                            <TableCell>{v.cliente}</TableCell>
                                            <TableCell>{v.empleado}</TableCell>
                                            <TableCell>{v.action}</TableCell>

                                            </TableRow>
                                        ))
                                    )}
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
    );
}

export default VisitaTable;