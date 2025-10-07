import { Autocomplete, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { API_URL } from "../../../config";
import Swal from "sweetalert2";

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
function UserServicioRealizado() {


    const [visitas, setVisitas] = useState([]);
    
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editFields, setEditFields] = useState({
        descripcion: "",
        precio: "",
        visitaId: null,
    });  
    

    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editItemId, setEditItemId] = useState(null);

    const fetchVisitas = async () => {
        try {
            const response = await fetch(`${API_URL}/visitas`,{
                method: 'GET',
            });
            if (response.ok) {
                const data = await response.json();
                const visitasData = data.map((item) => ({
                    id: item.id,
                    fecha: item.fecha,
                    observaciones: item.observaciones
                }));
                setVisitas(visitasData);

            }
            
        } catch (error) {
            console.log("Error fetching productos:", error);
        }
    }

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/servicios-realizados`,{
                method: 'GET',
            });
            if (response.ok) {
                const dataWithActions = (await response.json());
                const dataFinal = dataWithActions.map(item => ({
                    id: item.id,
                    descripcion: item.descripcion,
                    precio: item.precio,
                    visita: item.visita,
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
        }finally {
            setLoading(false);
        }
    }
    const handleDelete = async (itemId) => {
        try {
            const resultado = await Swal.fire({
                title: "Do you want to save the changes?",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Save",
                denyButtonText: `Don't save`
                })
            const result = await fetch(`${API_URL}/servicios-realizados/delete-servicio/${itemId}`, {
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
    const handleNew = () => {
        setEditFields({
            descripcion: "",
            precio: "",
            visitaId: null,
        })
        setEditDialogOpen(true);
    }


    const handleSaveNew = async () => {
        try {
            const response = await fetch(`${API_URL}/servicios-realizados/add-servicio`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    descripcion: editFields.descripcion,
                    precio: editFields.precio,
                    visita: { id: editFields.visitaId.id },
                })
            });
            if (response.ok) {
                Swal.fire("Exito", "Servicio creado correctamente", "success");
                fetchData();
            } else {
                    Swal.fire("ERROR", "Error al crear el Servicio", "error");
            }
        } catch (error) {
            
        }
        finally {
            setEditItemId(null);
            setEditDialogOpen(false);
        }
    }

    const handleEdit = (e, item) => {
        e.preventDefault();
        setEditItemId(item);
        setEditFields({
            descripcion: item.descripcion,
            precio: item.precio,
            visitaId: item.visitaId,
        });
        setEditDialogOpen(true);
    }
    
    const handleSaveEdit = async (item) => {
        try {
            const updateEditFields = editFields;
            const response = await fetch(`${API_URL}/servicios-realizados/update-servicio/${item.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    descripcion: updateEditFields.descripcion,
                    precio: updateEditFields.precio,
                    visita: { id: editFields.visitaId.id },
                }),
            });
            if (response.ok) {
                Swal.fire("Exito", "Servicio actualizada correctamente", "success");
                fetchData();
            } else {
                    Swal.fire("ERROR", "Error al actualizar la Servicio", "error");
            }
        } catch (error) {
            Swal.fire("Erro" , `Error al editar Servicio con el id ${item.id}, "error"`)
        }finally {
            setEditItemId(null);
            
        }
    }

    const handleCancelEdit = () => {
        setEditItemId(null);
        setEditDialogOpen(false);
    }

    useEffect ( () => {
        fetchData();
        fetchVisitas();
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
        >Nueva Visita</Button>

        <Dialog open={editDialogOpen} onClose={handleCancelEdit} fullWidth maxWidth="sm">
            <DialogTitle>{editItemId ? "Editar Servicio" : "Nuevo Servicio"}</DialogTitle>
            <DialogContent>
                <Box sx={{display: "flex",flexDirection:"column", gap:2}}>
                    <TextField
                        label="Descripcion"
                        fullWidth
                        margin="normal"
                        value={editFields.descripcion}
                        onChange={(e) => setEditFields({...editFields, descripcion: e.target.value})}    
                    />
                    <TextField
                        label="Precio"
                        fullWidth
                        margin="normal"
                        value={editFields.precio}
                        onChange={(e) => setEditFields({...editFields, precio: e.target.value})}    
                    />
                    <Autocomplete
                        disableCloseOnSelect
                        options={visitas}
                        getOptionLabel={(option) => option.observaciones}
                        value={editFields.visitaId || null}
                        onChange={(event, newValue) => {
                            setEditFields({
                                ...editFields,
                                    visitaId: newValue
                                });               
                        }}

                        renderInput={(params) => (
                            <TextField {...params} label="Selecciona una visita" variant="standard"/>
                        )}
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCancelEdit} color="secondary">Cancelar</Button>
                <Button onClick={() =>
                    editItemId ? handleSaveEdit(editItemId) 
                    : handleSaveNew()} 
                     variant="contained" color="warning">
                    {editItemId ? "Guardar" : "Crear"}
                </Button>
            </DialogActions>

        </Dialog>
        
        </>
    )
    
}

export default UserServicioRealizado;