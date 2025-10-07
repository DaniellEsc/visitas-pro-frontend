import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import Swal from "sweetalert2";
import { Autocomplete, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from '@mui/material';
import { API_URL } from '../../../config';
import { useEffect, useState } from 'react';
function UseVisita() {

    // Estados para almacenar los datos
    const [clientes, setClientes] = useState([]);
    const [empleados, setEmpleados] = useState([]);

    const [data , setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editFields, setEditFields] = useState({
        fecha: "",
        observaciones: "",
        clienteId: null,
        empleadoId: null,
    });
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editItemId, setEditItemId] = useState(null);

    // listado de Clientes
    const fetchClientes = async () => {
        try {
            const response = await fetch(`${API_URL}/clientes`,{
                method: 'GET',
            });
            if (response.ok) {
                const data = await response.json();
                const clientesData = data.map(item => ({
                    id: item.id,
                    nombre: item.nombre,
                    apellido: item.apellido,
                    cedula: item.cedula,
                    telefono: item.telefono,
                    direccion: item.direccion,
                }));
                setClientes(clientesData);
                
            }
        } catch (error) {
            console.log("Error fetching productos:", error);
        }
    }
    // Listado de Empleados
    const fetchEmpleados = async () => {
        try {
            const response = await fetch(`${API_URL}/empleados`,{
                method: 'GET',
            });
            if (response.ok) {
                const data = await response.json();
                const empleadosData = data.map(item => ({
                    id: item.id,
                    nombre: item.nombre,
                    correo: item.correo,
                    telefono: item.telefono,
                    cargo: item.cargo,
                }));
                setEmpleados(empleadosData);
            }
        } catch (error) {
            
        }
    }

    // listar tabla de visitas
    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_URL}/visitas`,{
                method: 'GET',
            });
            if (response.ok) {
                const dataWithActions = (await response.json());
                const dataFinal = dataWithActions.map(item => ({
                    id: item.id,
                    fecha: item.fecha,
                    observaciones: item.observaciones,
                    cliente: item.cliente?.nombre,
                    empleado: item.empleado?.nombre,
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
                                onClick={(e => handleEdit(e, item))}
                                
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

    // metodo para crear visitas
    const handleNew = () => {
        setEditFields({
            fecha: "",
            observaciones: "",
            clienteId: null, 
            empleadoId: null,
        });
        setEditDialogOpen(true);
    }
    // metodo para guardar nueva visita
    const handleSaveNew = async () => {
            console.log("editFields completo:", editFields);
            console.log("clienteId:", editFields.clienteId);
            console.log("empleadoId:", editFields.empleadoId);

            // Validación
            if (!editFields.clienteId || !editFields.empleadoId || !editFields.fecha) {
                Swal.fire("Error", "Debes completar todos los campos obligatorios", "warning");
                return;
            }
        try {
            const response = await fetch(`${API_URL}/visitas/add-visita`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fecha: editFields.fecha,
                    observaciones: editFields.observaciones,
                    cliente: { id: editFields.clienteId.id },      
                    empleado: { id: editFields.empleadoId.id },
                }),
            });
            if (response.ok) {
                Swal.fire("Exito", "Empleado creado correctamente", "success");
                fetchData();
            } else {
                 Swal.fire("ERROR", "Error al crear el empleado", "error");
            }
        } catch (error) {
            
        }
        finally {
            setEditItemId(null);
            setEditDialogOpen(false);
        }
    }

    // metodo para editar visita
    const handleEdit = (e, item) => {
        
        e.preventDefault();
        setEditItemId(item);
        setEditFields({
            fecha: item.fecha,
            observaciones: item.observaciones,
            clienteId:  item.clienteId,
            empleadoId: item.empleadoId, 
        });
        setEditDialogOpen(true);
    }

    // metodo para guardar edicion de visita
    const handleSaveEdit = async (item) => {
        try {
            const updateEditFields = editFields;
            const response = await fetch(`${API_URL}/visitas/update-visita/${item.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fecha: updateEditFields.fecha,
                    observaciones: updateEditFields.observaciones,
                    cliente: { id: editFields.clienteId.id },      
                    empleado: { id: editFields.empleadoId.id },
                }),
            });
            if (response.ok) {
                Swal.fire("Exito", "Visita actualizada correctamente", "success");
                fetchData();
            } else {
                 Swal.fire("ERROR", "Error al actualizar la visita", "error");
            }
        } catch (error) {
            Swal.fire("Erro" , `Error al editar cliente con el id ${item.id}, "error"`)
        }finally {
            setEditItemId(null);
            setEditDialogOpen(false);
        }
    }

    // metodo para cancelar edicion
    const handleCancelEdit = () => {
        setEditItemId(null);
        setEditDialogOpen(false);
    }

    useEffect ( () => {
        fetchData();
        fetchClientes();
        fetchEmpleados();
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
            <DialogTitle>{editItemId ? 'Editar Visita' : 'Nueva Visita'}</DialogTitle>
            <DialogContent>
                <Box sx={{display: "flex",flexDirection:"column", gap:2}}>
                    <TextField
                    label="Fecha"
                    type="date"
                    fullWidth
                    margin="normal"
                    value={editFields.fecha || ""}
                    onChange={(e) => setEditFields({ ...editFields, fecha: e.target.value })}
                    InputLabelProps={{
                        shrink: true, // para que no se superponga el label
                    }}
                    />
                    <TextField
                        label="Observaciones"
                        fullWidth
                        margin="normal"
                        value={editFields.observaciones}
                        onChange={(e) => setEditFields({...editFields, observaciones: e.target.value})}    
                    />
                    <Autocomplete
                        disableCloseOnSelect
                        options={clientes}
                        getOptionLabel={(option) => option.nombre}
                        value={editFields.clienteId || null}
                        onChange={(event, newValue) => {
                            setEditFields({
                                ...editFields,
                                 clienteId: newValue
                                });               
                        }}

                        renderInput={(params) => (
                            <TextField {...params} label="Selecciona un cliente" variant="standard"/>
                        )}
                    />
                    <Autocomplete
                        disableCloseOnSelect
                        options={empleados}
                        getOptionLabel={(option) => option.nombre}
                        value={editFields.empleadoId || null}
                        onChange={(event, newValue) => {
                            setEditFields({
                                ...editFields,
                                 empleadoId: newValue
                                });               
                        }}

                        renderInput={(params) => (
                            <TextField {...params} label="Selecciona un empleado" variant="standard"/>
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
    );
}

export default UseVisita;