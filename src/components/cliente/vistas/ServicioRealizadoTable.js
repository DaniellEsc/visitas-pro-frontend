import { Box, CircularProgress, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import UserServicioRealizado from "../data/UseServicioRealizado";

function ServicoioRealizadoTable() {

    const dataArray = UserServicioRealizado();
    const baseData = dataArray.props.children[0];
    const loading = dataArray.props.children[1];
    const newData = dataArray.props.children[2];
    const editDialog = dataArray.props.children[3];

    return (
        <>
        <Box sx={{display: "flex", justifyContent:"center", width: "100%", px:2, marginTop:"20px"}}>
            <Box sx={{width:"90%", maxWidth:1000, mt:4}}>
                <Typography variant="h5" gutterBottom>Listado de Servicios</Typography>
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
                                        <TableCell>Descripcion</TableCell>
                                        <TableCell>Precio</TableCell>
                                        <TableCell>acciones</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {baseData.length === 0 ?(
                                        <TableRow>
                                            <TableCell colSpan={6} align="center"> No hay datos de clientes</TableCell>
                                        </TableRow>
                                    ):(
                                       baseData.map((s) =>(
                                            <TableRow key={s.id}>
                                            <TableCell>{s.id}</TableCell>
                                            <TableCell>{s.descripcion}</TableCell>
                                            <TableCell>{s.precio}</TableCell>
                                            <TableCell>{s.action}</TableCell>
                                            </TableRow>
                                       ))
                                    )}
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

export default ServicoioRealizadoTable;