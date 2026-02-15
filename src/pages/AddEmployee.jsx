import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, Button, TextField, Typography, Container, Paper, Grid, Alert, Divider 
} from '@mui/material';
import api from '../services/api';

export default function AddEmployee() {
  const navigate = useNavigate();
  
  // State menampung Email/Pass (User) DAN Data Pegawai (Employee)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    nip: '',
    nama: '',
    jabatan: '',
    divisi: ''
  });
  const [error, setError] = useState('');

  // Handle perubahan input text
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // POST ke Backend Golang endpoint /users
      // Backend akan otomatis buat User Login + Data Pegawai
      await api.post('/users', formData);
      
      alert("Sukses! User login dan data pegawai berhasil dibuat.");
      navigate('/employees'); // Kembali ke list pegawai
    } catch (err) {
      console.error(err);
      setError('Gagal menambah data. Email mungkin sudah digunakan atau server error.');
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom fontWeight="bold" color="primary">
          Tambah User & Pegawai Baru
        </Typography>
        <Typography variant="body2" color="textSecondary" paragraph>
          Form ini akan membuatkan Akun Login sekaligus Data Diri Pegawai.
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            
            {/* BAGIAN 1: AKUN LOGIN */}
            <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 1 }}>1. Informasi Akun Login</Typography>
                <Divider />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="Email (Untuk Login)" name="email" type="email"
                value={formData.email} onChange={handleChange} required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="Password" name="password" type="password"
                value={formData.password} onChange={handleChange} required
              />
            </Grid>

            {/* BAGIAN 2: DATA PEGAWAI */}
            <Grid item xs={12}>
                <Typography variant="h6" sx={{ mt: 1 }}>2. Data Diri Pegawai</Typography>
                <Divider />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="Nama Lengkap" name="nama"
                value={formData.nama} onChange={handleChange} required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="NIP" name="nip"
                value={formData.nip} onChange={handleChange} required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="Jabatan (Misal: Staff)" name="jabatan"
                value={formData.jabatan} onChange={handleChange} required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth label="Divisi (Misal: IT)" name="divisi"
                value={formData.divisi} onChange={handleChange} required
              />
            </Grid>
            
            {/* TOMBOL AKSI */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Box display="flex" gap={2}>
                <Button 
                  type="submit" variant="contained" color="primary" size="large" fullWidth
                >
                  Simpan User & Pegawai
                </Button>
                <Button 
                  variant="outlined" color="secondary" size="large" fullWidth
                  onClick={() => navigate('/employees')}
                >
                  Batal
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
}