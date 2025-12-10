import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Paper, Typography, Button, Stack } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import { IconTools } from '@tabler/icons-react';

const MODULE_TITLES = {
  '/curado': 'Curado',
  '/curado/monitoreo': 'Curado - Monitoreo',
  '/curado/casa-tabaco': 'Curado - Casa de Tabaco',
  '/curado/acciones': 'Curado - Acciones Automáticas',
  '/curado/control-diario': 'Curado - Control Diario',
  '/fermentacion': 'Fermentación',
  '/seleccion-clasificacion': 'Selección y Clasificación',
  '/torcido': 'Torcido',
  '/almacenamiento': 'Almacenamiento',
};

const ModuleEnProduccion = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const title = MODULE_TITLES[pathname] || 'Módulo en Producción';

  return (
    <PageContainer title={title} description={`${title} en desarrollo`}>
      <Box
        sx={{
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: 2,
        }}
      >
        <Paper
          elevation={8}
          sx={{
            maxWidth: 540,
            width: '100%',
            p: { xs: 3, md: 4 },
            textAlign: 'center',
            background: '#0c1d14',
            border: '1px solid #123222',
            boxShadow: '0 15px 50px rgba(0,0,0,0.35)',
          }}
        >
          <Stack spacing={2} alignItems="center">
            <Box
              sx={{
                height: 72,
                width: 72,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #1faa59, #0f7f3a)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#e8f5e9',
              }}
            >
              <IconTools size={34} />
            </Box>
            <Typography variant="h4" fontWeight={700} color="#e8f5e9">
              Módulo en producción
            </Typography>
            <Typography variant="subtitle1" color="#c8e6c9">
              Estamos preparando algo nuevo para ti.
            </Typography>
            <Typography variant="body2" color="#a5d6a7" sx={{ maxWidth: 420 }}>
              Este módulo estará disponible próximamente para complementar el flujo de producción del tabaco.
              Nuestro equipo está trabajando para habilitarlo con todos los detalles necesarios.
            </Typography>
            <Typography variant="caption" color="#8bc34a" fontWeight={700} letterSpacing={1}>
              Lanzamiento estimado: pendiente
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/dashboard')}
              sx={{ mt: 1, px: 3, textTransform: 'none', fontWeight: 700 }}
            >
              Volver al Dashboard
            </Button>
          </Stack>
        </Paper>
      </Box>
    </PageContainer>
  );
};

export default ModuleEnProduccion;
