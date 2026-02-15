import { useEffect, useState } from 'react';
import { 
  AppBar, Toolbar, Typography, Button, Container, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Box // Tambahan: Import Box untuk layout tombol
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import AddIcon from '@mui/icons-material/Add';

export default function Dashboard() {
  const [pegawai, setPegawai] = useState([]);
  const navigate = useNavigate();

  // Fungsi Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  // Ambil Data saat halaman dibuka
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/employees'); // Endpoint backend: /employees
        setPegawai(response.data); // Asumsi response.data adalah array pegawai
      } catch (error) {
        console.error("Gagal ambil data", error);
        if (error.response && error.response.status === 401) {
          handleLogout(); // Token expired, tendang ke login
        }
      }
    };
    fetchData();
  }, []);

  return (
    <>
      {/* Navbar Sederhana */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Dashboard Pegawai
          </Typography>
          <Button color="inherit" onClick={handleLogout}>Logout</Button>
        </Toolbar>
      </AppBar>

      {/* Konten Utama */}
      <Container sx={{ mt: 4 }}>
        
        {/* BAGIAN JUDUL & TOMBOL TAMBAH (Dimodifikasi) */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h4">Daftar Pegawai</Typography>
            <Button 
              variant="contained" 
              color="primary"
              startIcon={<AddIcon />} 
              onClick={() => navigate('/add-employee')}
            >
              Tambah Pegawai
            </Button>
        </Box>
        
        {/* Tabel Data */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#eeeeee' }}>
                <TableCell><b>NIP</b></TableCell>
                <TableCell><b>Nama</b></TableCell>
                <TableCell><b>Jabatan</b></TableCell>
                <TableCell><b>Divisi</b></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pegawai.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.nip}</TableCell>
                  <TableCell>{row.nama}</TableCell>
                  <TableCell>{row.jabatan}</TableCell>
                  <TableCell>{row.divisi}</TableCell>
                </TableRow>
              ))}
              {pegawai.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">Belum ada data</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </>
  );
}