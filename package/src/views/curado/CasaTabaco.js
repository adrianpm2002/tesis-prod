import React from 'react';
import { Box, Grid, Stack, Typography, TextField, MenuItem, Card, CardContent, Divider, Chip } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from 'src/components/shared/DashboardCard';

const CasaTabaco = () => {
  return (
    <PageContainer title="Casa de Tabaco" description="Ficha y automatizaciones">
      <Stack spacing={3}>
        <DashboardCard title="Datos de la casa">
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField fullWidth label="Código de casa" placeholder="CT-001" />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField fullWidth label="Capacidad (cujes)" placeholder="120" type="number" />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField fullWidth label="Niveles" placeholder="3" type="number" />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField fullWidth select label="Tipo" defaultValue="aire">
                <MenuItem value="aire">Aire natural</MenuItem>
                <MenuItem value="kalfriza">Control Kalfriza</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField fullWidth select label="Estado" defaultValue="activa">
                <MenuItem value="activa">Activa</MenuItem>
                <MenuItem value="mantenimiento">Mantenimiento</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DashboardCard>

        <DashboardCard title="Acciones automáticas">
          <Grid container spacing={2}>
            {[{
              title: 'Alerta si HR < 80% en amarillamiento',
              detail: 'Notificar y sugerir humidificación temporal'
            }, {
              title: 'Alerta si T supera 34°C en fase final',
              detail: 'Recomendación de abrir puertas y ventilar'
            }, {
              title: 'Recomendación de mover cujes',
              detail: 'Sugerir rotación de niveles para homogenizar'
            }, {
              title: 'Recomendación abrir/cerrar puertas',
              detail: 'Basado en HR y fase actual'
            }].map((item) => (
              <Grid item xs={12} sm={6} key={item.title}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Stack spacing={1}>
                      <Typography variant="subtitle1">{item.title}</Typography>
                      <Typography variant="body2" color="text.secondary">{item.detail}</Typography>
                      <Divider />
                      <Chip label="Automático" color="success" size="small" />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </DashboardCard>
      </Stack>
    </PageContainer>
  );
};

export default CasaTabaco;
