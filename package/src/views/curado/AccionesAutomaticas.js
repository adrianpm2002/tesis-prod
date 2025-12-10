import React from 'react';
import { Grid, Stack, Typography, Card, CardContent, TextField, Switch, FormControlLabel, Divider } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from 'src/components/shared/DashboardCard';

const AccionesAutomaticas = () => {
  return (
    <PageContainer title="Acciones automáticas" description="Reglas y umbrales">
      <Stack spacing={3}>
        <DashboardCard title="Reglas de alerta">
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <FormControlLabel control={<Switch defaultChecked />} label="Alerta HR < 80% en amarillamiento" />
                  <Divider sx={{ my: 1 }} />
                  <TextField fullWidth label="Umbral HR (%)" type="number" defaultValue={80} />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <FormControlLabel control={<Switch defaultChecked />} label="Alerta T > 34°C en fase final" />
                  <Divider sx={{ my: 1 }} />
                  <TextField fullWidth label="Umbral T (°C)" type="number" defaultValue={34} />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </DashboardCard>

        <DashboardCard title="Recomendaciones automáticas">
          <Grid container spacing={2}>
            {[{
              label: 'Mover cujes',
              detail: 'Rotación de niveles para homogenizar'
            }, {
              label: 'Abrir/cerrar puertas',
              detail: 'Basado en HR y fase'
            }].map((rec) => (
              <Grid item xs={12} sm={6} key={rec.label}>
                <Card variant="outlined">
                  <CardContent>
                    <Stack spacing={1}>
                      <Typography variant="subtitle1">{rec.label}</Typography>
                      <Typography variant="body2" color="text.secondary">{rec.detail}</Typography>
                      <FormControlLabel control={<Switch defaultChecked />} label="Habilitada" />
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

export default AccionesAutomaticas;
