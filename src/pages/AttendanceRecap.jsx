import { useEffect, useState } from 'react';
import { 
  Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Chip 
} from '@mui/material';
import api from '../services/api';

export default function AttendanceRecap() {
  const [rekap, setRekap] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/attendance');
        setRekap(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom fontWeight="bold">
        Rekap Absensi Bulan Ini
      </Typography>
      <TableContainer>
        <Table>
          <TableHead sx={{ bgcolor: '#eeeeee' }}>
            <TableRow>
              <TableCell><b>Tanggal</b></TableCell>
              <TableCell><b>Waktu</b></TableCell>
              <TableCell><b>Nama Pegawai</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell><b>Keterangan</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rekap.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.tanggal}</TableCell>
                <TableCell>{row.waktu}</TableCell>
                <TableCell>{row.nama}</TableCell>
                <TableCell>
                  <Chip 
                    label={row.status} 
                    color={row.status === 'Hadir' ? 'success' : 'warning'} 
                    size="small" 
                  />
                </TableCell>
                <TableCell>{row.keterangan || '-'}</TableCell>
              </TableRow>
            ))}
            {rekap.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">Belum ada data absensi bulan ini.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}