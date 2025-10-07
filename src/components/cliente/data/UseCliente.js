import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField, Typography } from "@mui/material"
import { useEffect, useState } from "react"
import { API_URL } from "../../../config"

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import Swal from "sweetalert2";
function UseCliente() {


    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [editFields, setEditFields] = useState({
        nombre:"",
        apellido:"",
        cedula:"",
        telefono:"",
        direccion:"",
    })

    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [editItemId, setEditItemId] = useState(null)
    
    // abrir dialogo para nuevo cliente
    const handleNew = () => {
        setEditFields({
            nombre:"",
            apellido:"",
            cedula:"",
            telefono:"",
            direccion:"",
        })
        setEditDialogOpen(true);
    }
    // metodo para crear nuevo cliente
    const handleConfirmNew = async() => { 
        try {
            const response = await fetch(`${API_URL}/clientes/add-cliente`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nombre: editFields.nombre,
                    apellido: editFields.apellido,
                    cedula: editFields.cedula,
                    telefono: editFields.telefono,
                    direccion: editFields.direccion,
                })
            });
            if(response.ok) {
                Swal.fire("Exito", "Cliente creado correctamente", "success");
                fetchData();
            }else {
                Swal.fire("ERROR", "Error al crear el cliente", "error");
            }

        } catch (error) {
            
        }
        finally {
            setEditItemId(null)
            setEditDialogOpen(false)
        }
    }

    const handleEdit = (e, item) => {
        e.preventDefault();
        setEditItemId(item);
        setEditFields({
            nombre: item.nombre,
            apellido: item.apellido,
            cedula: item.cedula,
            telefono: item.telefono,
            direccion: item.direccion,
        })
        setEditDialogOpen(true);
    };

    const handleCancelEdit = () => {
        setEditItemId(null);
        setEditDialogOpen(false);
    }

    // metodo eliminar
    const handleDelete = async (itemId) => {
        try {
            const result = await Swal.fire({
            title: "Do you want to save the changes?",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Save",
            denyButtonText: `Don't save`
            })
            const resukt = await fetch(`${API_URL}/clientes/delete-cliente/${itemId}`, {
                method: 'DELETE',
            });
            if (resukt.ok) {
                Swal.fire("Exito", "Cliente eliminado correctamente", "success")
                fetchData();
            }

        } catch (error) {
             Swal.fire("Erro", "Error ", "error");
        }
    }

    // metodo confimar edicion
    const handleConfirmEdit = async (item) => {
        try {
            const updateEditFields = editFields;
            const response = await fetch(`${API_URL}/clientes/update-cliente/${item.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nombre: updateEditFields.nombre,
                    apellido: updateEditFields.apellido,
                    cedula: updateEditFields.cedula,
                    telefono: updateEditFields.telefono,
                    direccion: updateEditFields.direccion,
                }),
            }); 
            if (response.ok) {
                Swal.fire("Exito", "Cliente actualizado correctamente", "success")
                fetchData();
                setEditDialogOpen(false);
            }else {
                Swal.fire("Error", "Error al actualizar el cliente", "error")
            }
        } catch (error) {
            Swal.fire("Erro" , `Error al editar cliente con el id ${item.id}, "error"`)
        } finally {
            setEditItemId(null)
            setEditDialogOpen(false)
        }
    }

    // Fetch data from API
    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/clientes`, {
                method: 'GET',
            });
            if (response.ok) {
                const dataWithActions = (await response.json());
                const dataFinal = dataWithActions.map(item => ({
                    id: item.id,
                    nombre: item.nombre,
                    apellido: item.apellido,
                    cedula: item.cedula,
                    telefono: item.telefono,
                    direccion: item.direccion,
                    action: (
                        <>
                        <Typography
                                component="a"
                                href="#"
                                variant="caption"
                                color="success"
                                fontWeight="medium"
                                style={{marginRight: 8}}
                                onClick={(e => handleEdit(e, item))}
                            >
                            <EditIcon/>
                        </Typography>
                        <Typography
                                component="a"
                                href="#"
                                variant="error"
                                color="error"
                                fontWeight="medium"
                                style={{marginRight: 8}}
                                onClick={(e => handleDelete(item.id))}
                            >
                            <DeleteIcon/>
                        </Typography>
                        </>
                    )
                }));
                setData(dataFinal);
                
            } 
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
     }

    

    useEffect ( () => {
        fetchData();
    },[]);

    return (
        <>
        
        {data}
        {loading}
        
        <Button
        variant="contained"
        color="primary"
        startIcon={<AddIcon />}
        onClick={handleNew}
        sx={{ mr: 1 }}
        >
            Nuevo Cliente
        </Button>
        <Dialog open={editDialogOpen} onClose={handleCancelEdit} fullWidth maxWidth="sm">
            <DialogTitle>
                {editItemId ? "Editar Cliente" : "Nuevo Cliente"}
            </DialogTitle>
            <DialogContent>
                <Box  sx={{display: "flex",flexDirection:"column", gap:2}}>
                    <TextField
                        label="Cedula"
                        fullWidth
                        margin="normal"
                        value={editFields.cedula}
                        onChange={(e) => setEditFields({...editFields, cedula: e.target.value})}
                    />
                    <TextField
                        label="Nombre"
                        fullWidth
                        margin="normal"
                        value={editFields.nombre}
                        onChange={(e) => setEditFields({...editFields, nombre: e.target.value})}    
                    />
                    <TextField
                        label="Apellido"
                        fullWidth
                        margin="normal"
                        value={editFields.apellido}
                        onChange={(e) => setEditFields({...editFields, apellido: e.target.value})}    
                    />
                    <TextField
                        label="Telefono"
                        fullWidth
                        margin="normal"
                        value={editFields.telefono}
                        onChange={(e) => setEditFields({...editFields, telefono: e.target.value})}    
                    />
                    <TextField
                        label="Direccion"
                        fullWidth
                        margin="normal"
                        value={editFields.direccion}
                        onChange={(e) => setEditFields({...editFields, direccion: e.target.value})}    
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCancelEdit}  color="warning">Cancelar</Button>
                <Button onClick={() =>
                    editItemId ? handleConfirmEdit(editItemId) 
                    : handleConfirmNew()} 
                     variant="contained" color="warning">
                    {editItemId ? "Guardar" : "Crear"}
                     </Button>
            </DialogActions>
        </Dialog>
        </>
    )
}

export default UseCliente;