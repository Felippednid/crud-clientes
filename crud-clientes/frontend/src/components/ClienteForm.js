import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
  Alert,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/pt-br';

const PROFISSOES = [
  'Programador',
  'Consultor de Vendas',
  'SDR',
  'Suporte ao Cliente',
];

const ClienteForm = ({ open, onClose, onSave, clienteEdit }) => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    data_nascimento: null,
    profissao: '',
    observacoes: '',
  });
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    if (clienteEdit) {
      setFormData({
        nome: clienteEdit.nome || '',
        email: clienteEdit.email || '',
        data_nascimento: clienteEdit.data_nascimento ? dayjs(clienteEdit.data_nascimento) : null,
        profissao: clienteEdit.profissao || '',
        observacoes: clienteEdit.observacoes || '',
      });
    } else {
      setFormData({
        nome: '',
        email: '',
        data_nascimento: null,
        profissao: '',
        observacoes: '',
      });
    }
    setErrors([]);
  }, [clienteEdit, open]);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setErrors([]);
  };

  const handleSubmit = async () => {
    try {
      const dataToSend = {
        ...formData,
        data_nascimento: formData.data_nascimento
          ? formData.data_nascimento.format('YYYY-MM-DD')
          : null,
      };
      await onSave(dataToSend);
      handleClose();
    } catch (error) {
      if (error.errors) {
        setErrors(error.errors);
      } else if (error.error) {
        setErrors([error.error]);
      } else {
        setErrors(['Erro ao salvar cliente']);
      }
    }
  };

  const handleClose = () => {
    setFormData({
      nome: '',
      email: '',
      data_nascimento: null,
      profissao: '',
      observacoes: '',
    });
    setErrors([]);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {clienteEdit ? 'Editar Cliente' : 'Novo Cliente'}
      </DialogTitle>
      <DialogContent>
        {errors.length > 0 && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errors.map((error, index) => (
              <div key={index}>{error}</div>
            ))}
          </Alert>
        )}
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Nome"
              value={formData.nome}
              onChange={(e) => handleChange('nome', e.target.value)}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="pt-br">
              <DatePicker
                label="Data de Nascimento"
                value={formData.data_nascimento}
                onChange={(newValue) => handleChange('data_nascimento', newValue)}
                maxDate={dayjs()}
                format="DD/MM/YYYY"
                slotProps={{
                  textField: {
                    fullWidth: true,
                    required: true,
                  },
                }}
              />
            </LocalizationProvider>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              label="Profissão"
              value={formData.profissao}
              onChange={(e) => handleChange('profissao', e.target.value)}
              required
            >
              {PROFISSOES.map((profissao) => (
                <MenuItem key={profissao} value={profissao}>
                  {profissao}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Observações"
              multiline
              rows={4}
              value={formData.observacoes}
              onChange={(e) => handleChange('observacoes', e.target.value)}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ClienteForm;
