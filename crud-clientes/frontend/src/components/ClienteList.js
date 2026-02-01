import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Chip,
  Typography,
  Box,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import dayjs from 'dayjs';

const ClienteList = ({ clientes, onEdit, onDelete }) => {
  const formatDate = (date) => {
    return dayjs(date).format('DD/MM/YYYY');
  };

  const getProfissaoColor = (profissao) => {
    const colors = {
      'Programador': 'primary',
      'Consultor de Vendas': 'success',
      'SDR': 'warning',
      'Suporte ao Cliente': 'info',
    };
    return colors[profissao] || 'default';
  };

  if (clientes.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" color="text.secondary">
          Nenhum cliente cadastrado
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Clique em "Novo Cliente" para adicionar o primeiro cadastro
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Nome</strong></TableCell>
            <TableCell><strong>Email</strong></TableCell>
            <TableCell><strong>Data de Nascimento</strong></TableCell>
            <TableCell><strong>Profissão</strong></TableCell>
            <TableCell><strong>Observações</strong></TableCell>
            <TableCell align="center"><strong>Ações</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {clientes.map((cliente) => (
            <TableRow key={cliente.id} hover>
              <TableCell>{cliente.nome}</TableCell>
              <TableCell>{cliente.email}</TableCell>
              <TableCell>{formatDate(cliente.data_nascimento)}</TableCell>
              <TableCell>
                <Chip
                  label={cliente.profissao}
                  color={getProfissaoColor(cliente.profissao)}
                  size="small"
                />
              </TableCell>
              <TableCell>
                {cliente.observacoes ? (
                  <Typography
                    variant="body2"
                    sx={{
                      maxWidth: 200,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {cliente.observacoes}
                  </Typography>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    -
                  </Typography>
                )}
              </TableCell>
              <TableCell align="center">
                <Tooltip title="Editar">
                  <IconButton
                    color="primary"
                    onClick={() => onEdit(cliente)}
                    size="small"
                  >
                    <Edit />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Excluir">
                  <IconButton
                    color="error"
                    onClick={() => onDelete(cliente)}
                    size="small"
                  >
                    <Delete />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ClienteList;
