import React, { useState } from 'react';
import { Box, Grid, Stack, Typography, Card, CardContent, Switch, FormControlLabel, Chip, Button, TextField, MenuItem } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from 'src/components/shared/DashboardCard';

const MonitoreoAmbiental = () => {
  const [modoManual, setModoManual] = useState(false);
  const [ventilacion, setVentilacion] = useState('cerradas');

  return (
    <PageContainer title="Monitoreo ambiental" description="Curado de tabaco">
      <Stack spacing={3}>
        <DashboardCard title="Resumen ambiental">
          <Grid container spacing={2}>
            {[{
              label: 'Temperatura interior', value: '31.5 °C', status: 'Objetivo 30-32 °C'
            }, {
              label: 'Humedad relativa', value: '82 %', status: 'Objetivo 80-85 %'
            }, {
              label: 'Ventilación', value: ventilacion === 'abiertas' ? 'Aberturas abiertas' : 'Aberturas cerradas', status: modoManual ? 'Manual' : 'Automático'
            }, {
              label: 'Fase del curado', value: 'Amarillamiento', status: 'Progresando'
            }, {
              label: 'Tiempo restante estimado', value: '18 h', status: 'Estimación dinámica'
            }].map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.label}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="subtitle2" color="text.secondary">{item.label}</Typography>
                    <Typography variant="h5" sx={{ my: 1 }}>{item.value}</Typography>
                    <Chip label={item.status} size="small" color="success" variant="outlined" />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </DashboardCard>

        <DashboardCard title="Control de ventilación">
          <Stack spacing={2}>
            <FormControlLabel
              control={<Switch checked={modoManual} onChange={(e) => setModoManual(e.target.checked)} />}
              label={modoManual ? 'Modo manual' : 'Modo automático'}
            />
            <Typography variant="body2" color="text.secondary">
              En modo automático se aplican las reglas de ventilación según fase y umbrales; en manual puedes forzar aperturas.
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  select
                  label="Estado de aberturas"
                  value={ventilacion}
                  onChange={(e) => setVentilacion(e.target.value)}
                  disabled={!modoManual}
                >
                  <MenuItem value="abiertas">Abertas</MenuItem>
                  <MenuItem value="cerradas">Cerradas</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Button variant="contained" disabled={!modoManual}>Aplicar cambio</Button>
              </Grid>
            </Grid>
          </Stack>
        </DashboardCard>
      </Stack>
    </PageContainer>
  );
};

export default MonitoreoAmbiental;
