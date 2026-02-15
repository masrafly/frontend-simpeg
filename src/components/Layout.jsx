import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  Box, CssBaseline, AppBar, Toolbar, Typography, Drawer, List, 
  ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, IconButton, Avatar, 
  Menu, MenuItem, Tooltip, Badge, Stack, Popover, List as MuiList, ListItemAvatar 
} from '@mui/material';

// Import Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import EditCalendarIcon from '@mui/icons-material/EditCalendar';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications'; 
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import api from '../services/api';

const drawerWidth = 260;

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  
  // State untuk Dropdown Profil & Notifikasi
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElNotif, setAnchorElNotif] = useState(null);
  
  // State Data Notifikasi
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const role = localStorage.getItem('role') || 'user';
  const namaUser = localStorage.getItem('nama') || 'User';

  // --- FUNGSI AMBIL NOTIFIKASI ---
  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      if (res.data) {
        setNotifications(res.data.data); // Array notifikasi
        setUnreadCount(res.data.total_unread); // Jumlah badge
      }
    } catch (err) {
      console.error("Gagal ambil notif", err);
    }
  };

  // Ambil notif saat halaman diload & polling setiap 10 detik
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000); 
    return () => clearInterval(interval);
  }, []);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);
  
  // Logic Buka Menu Notifikasi
  const handleOpenNotifMenu = (event) => setAnchorElNotif(event.currentTarget);

  // Logic Tutup Menu Notifikasi & Tandai Terbaca
  const handleCloseNotifMenu = async () => {
    setAnchorElNotif(null);
    if (unreadCount > 0) {
        try {
            await api.post('/notifications/read');
            setUnreadCount(0);
            // Update visual state jadi terbaca
            const updatedNotifs = notifications.map(n => ({ ...n, is_read: true }));
            setNotifications(updatedNotifs);
        } catch (err) {
            console.error(err);
        }
    }
  };

  const handleLogout = () => {
    handleCloseUserMenu();
    localStorage.clear();
    navigate('/');
  };

  const adminMenu = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Data Pegawai', icon: <PeopleIcon />, path: '/employees' },
    { text: 'Form Absensi', icon: <EditCalendarIcon />, path: '/attendance-form' },
    { text: 'Rekap Absensi', icon: <HistoryEduIcon />, path: '/attendance-recap' },
  ];

  const userMenu = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Form Absensi', icon: <EditCalendarIcon />, path: '/attendance-form' },
    { text: 'Riwayat Saya', icon: <HistoryEduIcon />, path: '/attendance-recap' },
  ];

  const menuItems = role === 'admin' ? adminMenu : userMenu;

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#f8f9fa' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'white' }}>
         <Typography variant="h6" fontWeight="800" color="primary" sx={{ letterSpacing: 1 }}>
            SIMPEG <span style={{ color: '#ff9800' }}>APP</span>
         </Typography>
      </Box>
      <Divider />
      <List sx={{ flexGrow: 1, px: 2, mt: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 2,
                '&.Mui-selected': {
                  bgcolor: 'primary.main', color: 'white',
                  '&:hover': { bgcolor: 'primary.dark' },
                  '& .MuiListItemIcon-root': { color: 'white' },
                },
                '&:hover': { bgcolor: '#e3f2fd' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: location.pathname === item.path ? 'white' : 'text.secondary' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ p: 2 }}>
        <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: 'error.main', '&:hover': { bgcolor: '#ffebee' } }}>
            <ListItemIcon><LogoutIcon color="error" /></ListItemIcon>
            <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      
      {/* NAVBAR */}
      <AppBar position="fixed" sx={{ width: { sm: `calc(100% - ${drawerWidth}px)` }, ml: { sm: `${drawerWidth}px` }, bgcolor: 'white', color: 'text.primary', boxShadow: '0px 1px 10px rgba(0,0,0,0.05)' }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} sx={{ mr: 2, display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
          
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" noWrap component="div" fontWeight="bold" sx={{ color: '#333' }}>
              Sistem Kepegawaian
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {role === 'admin' ? 'Administrator Portal' : 'Employee Portal'}
            </Typography>
          </Box>

          <Stack direction="row" spacing={2} alignItems="center">
            
            {/* --- ICON NOTIFIKASI --- */}
            <Tooltip title="Notifikasi">
              <IconButton size="large" color="inherit" onClick={handleOpenNotifMenu}>
                <Badge badgeContent={unreadCount} color="error">
                  <NotificationsIcon color={unreadCount > 0 ? "error" : "action"} />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* POPOVER LIST NOTIFIKASI */}
            <Popover
                open={Boolean(anchorElNotif)}
                anchorEl={anchorElNotif}
                onClose={handleCloseNotifMenu}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                PaperProps={{ sx: { width: 340, maxHeight: 450 } }}
            >
                <Box sx={{ p: 2, borderBottom: '1px solid #eee' }}>
                    <Typography fontWeight="bold">Notifikasi</Typography>
                </Box>
                <MuiList sx={{ p: 0 }}>
                    {!notifications || notifications.length === 0 ? (
                        <Box sx={{ p: 3, textAlign: 'center' }}>
                            <Typography variant="body2" color="text.secondary">Tidak ada notifikasi baru</Typography>
                        </Box>
                    ) : (
                        notifications.map((notif) => (
                            <ListItem key={notif.id} alignItems="flex-start" sx={{ bgcolor: notif.is_read ? 'white' : '#fff8e1', borderBottom: '1px solid #f0f0f0' }}>
                                <ListItemAvatar>
                                    <Avatar sx={{ bgcolor: notif.title.includes("Terlambat") ? '#ffebee' : '#e8f5e9' }}>
                                        {notif.title.includes("Terlambat") ? <WarningIcon color="error" /> : <CheckCircleIcon color="success" />}
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    primary={
                                        <Typography variant="subtitle2" fontWeight="bold" color={notif.title.includes("Terlambat") ? "error" : "textPrimary"}>
                                            {notif.title}
                                        </Typography>
                                    }
                                    secondary={
                                        <>
                                            <Typography component="span" variant="body2" color="text.primary" sx={{ display: 'block', mb: 0.5 }}>
                                                {notif.message}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {new Date(notif.created_at).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute:'2-digit' })}
                                            </Typography>
                                        </>
                                    }
                                />
                            </ListItem>
                        ))
                    )}
                </MuiList>
            </Popover>

            {/* PROFIL USER */}
            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Buka Pengaturan">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar sx={{ bgcolor: role === 'admin' ? '#1976d2' : '#2e7d32', width: 40, height: 40 }}>
                    {namaUser.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
              </Tooltip>
              
              <Menu
                sx={{ mt: '45px' }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                keepMounted
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                <Box sx={{ px: 2, py: 1, textAlign: 'center' }}>
                    <Typography variant="subtitle1" fontWeight="bold">{namaUser}</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase' }}>{role}</Typography>
                </Box>
                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </Box>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle} ModalProps={{ keepMounted: true }} sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}>
          {drawer}
        </Drawer>
        <Drawer variant="permanent" sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid #e0e0e0' } }} open>
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` }, bgcolor: '#f4f6f8', minHeight: '100vh' }}>
        <Toolbar /> 
        <Outlet />
      </Box>
    </Box>
  );
}