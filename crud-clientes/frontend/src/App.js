import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Alert,
  Snackbar,
  CircularProgress,
  Paper,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import ClienteList from './components/ClienteList';
import ClienteForm from './components/ClienteForm';
import ConfirmDialog from './components/ConfirmDialog';
import clienteService from './services/clienteService';

function App() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [clienteEdit, setClienteEdit] = useState(null);
  const [clienteDelete, setClienteDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    loadClientes();
  }, []);

  const loadClientes = async () => {
    setLoading(true);
    try {
      const data = await clienteService.getAll();
      setClientes(data);
    } catch (error) {
      showSnackbar('Erro ao carregar clientes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenForm = () => {
    setClienteEdit(null);
    setFormOpen(true);
  };

  const handleEdit = (cliente) => {
    setClienteEdit(cliente);
    setFormOpen(true);
  };

  const handleDelete = (cliente) => {
    setClienteDelete(cliente);
    setConfirmOpen(true);
  };

  const handleSave = async (clienteData) => {
    try {
      if (clienteEdit) {
        await clienteService.update(clienteEdit.id, clienteData);
        showSnackbar('Cliente atualizado com sucesso!', 'success');
      } else {
        await clienteService.create(clienteData);
        showSnackbar('Cliente cadastrado com sucesso!', 'success');
      }
      loadClientes();
      setFormOpen(false);
    } catch (error) {
      throw error;
    }
  };

  const confirmDelete = async () => {
    try {
      await clienteService.delete(clienteDelete.id);
      showSnackbar('Cliente excluído com sucesso!', 'success');
      loadClientes();
    } catch (error) {
      showSnackbar('Erro ao excluir cliente', 'error');
    } finally {
      setConfirmOpen(false);
      setClienteDelete(null);
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
          }}
        >
          <Typography variant="h4" component="h1" color="primary">
            Gerenciamento de Clientes
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<Add />}
            onClick={handleOpenForm}
          >
            Novo Cliente
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <ClienteList
            clientes={clientes}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </Paper>

      <ClienteForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        clienteEdit={clienteEdit}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Confirmar Exclusão"
        message={`Tem certeza que deseja excluir o cliente "${clienteDelete?.nome}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
