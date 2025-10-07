import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { API_URL } from "../../../config"
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from "@mui/material";

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

function UseEmpleado() { 

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editFields, setEditFields] = useState({
        nombre: "",
        correo: "",
        telefono: "",
        cargo: "",
    })

    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editItemId, setEditItemId] = useState(null);

    // abrir dialogo para nuevo empleado
    const handleNew = () => {
        setEditFields({
            nombre: "",
            correo: "",
            telefono: "",
            cargo: "",
        });
        setEditDialogOpen(true);
    
    }
    

    // metodo para crear nuevo empleado
    const handleConfirmNew = async () => {
        try {
            const response = await fetch(`${API_URL}/empleados/add-empleado`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nombre: editFields.nombre,
                    correo: editFields.correo,
                    telefono: editFields.telefono,
                    cargo: editFields.cargo,
                })
            });
            if (response.ok) {
                Swal.fire("Exito", "Empleado creado correctamente", "success");
                fetchData();
            } else {
                Swal.fire("ERROR", "Error al crear el empleado", "error");
            }
        } catch (error) {
            
        } finally { 
            setEditItemId(null);
            setEditDialogOpen(false);
        }
    }

    // metodo para obtener datos de empleados
    const handleEdit = (e, item) => {
        e.preventDefault();
        setEditItemId(item);
        setEditFields({
            nombre: item.nombre,
            correo: item.correo,
            telefono: item.telefono,
            cargo: item.cargo,
        });
        setEditDialogOpen(true);
    };

    // metodo para cancelar edicion
    const handleCancelEdit = () => {
        setEditItemId(null);
        setEditDialogOpen(false);
    }

    // metodo para eliminar datos de empleado
    const handleDelete = async (itemId) => {
        try {
            const resultado = await Swal.fire({
                title: "Do you want to save the changes?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Save",
                denyButtonText: `Don't save`
                })
            const result = await fetch(`${API_URL}/empleados/delete-empleado/${itemId}`, {
                method: 'DELETE',
            });
            if (result.ok) {
                Swal.fire("Exito", "Cliente eliminado correctamente", "success")
                fetchData();
                
            }

        } catch (error) {
             Swal.fire("Erro", "Error ", "error");
        }

    }

    // metodo para confirmar edicion
    const handleConfirmEdit = async (item) => {
        try {
            const updateEditFields = editFields;
            const response = await fetch(`${API_URL}/empleados/update-empleado/${item.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nombre: updateEditFields.nombre,
                    correo: updateEditFields.correo,
                    telefono: updateEditFields.telefono,
                    cargo: updateEditFields.cargo,
                }),
            });
            if (response.ok) {
                Swal.fire("Exito", "Cliente actualizado correctamente", "success")
                fetchData();
                setEditDialogOpen(false);
            } else {
                Swal.fire("Error", "Error al actualizar el empleado", "error");
            }
        } catch (error) {
            Swal.fire("Erro" , `Error al editar cliente con el id ${item.id}, "error"`)
        } finally {
            setEditItemId(null);
            setEditDialogOpen(false);
        }
    }

    // metodo para obtener datos
    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/empleados`,{
                method: 'GET',
            });
            if (response.ok) {
                const dataWithActions = (await response.json());
                const dataFinal = dataWithActions.map(item => ({
                    id: item.id,
                    nombre: item.nombre,
                    correo: item.correo,
                    telefono: item.telefono,
                    cargo: item.cargo,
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
            Nuevo Empleado
        </Button>
        <Dialog open={editDialogOpen} onClose={handleCancelEdit} fullWidth maxWidth="sm">
            <DialogTitle>
                {editItemId ? "Editar Empleado" : "Nuevo Empleado"}
            </DialogTitle>
            <DialogContent>
                <Box sx={{display: "flex",flexDirection:"column", gap:2}}>
                    <TextField
                        label="Nombre"
                        fullWidth
                        margin="normal"
                        value={editFields.nombre}
                        onChange={(e) => setEditFields({...editFields, nombre: e.target.value})}    
                    />
                    <TextField
                        label="Correo"
                        fullWidth
                        margin="normal"
                        value={editFields.correo}
                        onChange={(e) => setEditFields({...editFields, correo: e.target.value})}    
                    />
                    <TextField
                        label="Telefono"
                        fullWidth
                        margin="normal"
                        value={editFields.telefono}
                        onChange={(e) => setEditFields({...editFields, telefono: e.target.value})}    
                    />
                    <TextField
                        label="Cargo"
                        fullWidth
                        margin="normal"
                        value={editFields.cargo}
                        onChange={(e) => setEditFields({...editFields, cargo: e.target.value})}    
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

export default UseEmpleado;