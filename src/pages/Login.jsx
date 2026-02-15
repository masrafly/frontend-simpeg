import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, TextField, Typography, Card, CardContent, Alert } from '@mui/material';
import api from '../services/api'; // Import axios yang sudah kita buat

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Sesuaikan endpoint dengan backend kamu, misal: /login
      const response = await api.post('/login', { email, password });
      
      // Simpan token ke LocalStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.role); // Simpan Role (admin/user)
      localStorage.setItem('nama', response.data.nama); // Simpan Nama
      
      // Redirect ke Dashboard
      navigate('/dashboard');
    } catch (err) {
      setError('Login gagal! Cek email dan password.');
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f5f5f5">
      <Card sx={{ maxWidth: 400, width: '100%', p: 2 }}>
        <CardContent>
          <Typography variant="h5" component="div" gutterBottom textAlign="center">
            Login Sistem Pegawai
          </Typography>
          
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleLogin}>
            <TextField 
              fullWidth label="Email" margin="normal" 
              value={email} onChange={(e) => setEmail(e.target.value)} 
            />
            <TextField 
              fullWidth label="Password" type="password" margin="normal"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
            <Button 
              fullWidth variant="contained" color="primary" type="submit" sx={{ mt: 2 }}
            >
              Masuk
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}