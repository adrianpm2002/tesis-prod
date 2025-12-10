import React from 'react';
import { Grid, Stack, Typography, TextField, MenuItem, Card, CardContent } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from 'src/components/shared/DashboardCard';

const ControlDiario = () => {
  return (
    <PageContainer title="Control diario" description="Seguimiento del lote en curado">
      <Stack spacing={3}>
        <DashboardCard title="Observaciones del día">
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField fullWidth select label="Color de hojas" defaultValue="verde-amarillo">
                <MenuItem value="verde-amarillo">Verde-amarillo</MenuItem>
                <MenuItem value="amarillo">Amarillo</MenuItem>
                <MenuItem value="pajizo">Pajizo</MenuItem>
                <MenuItem value="marron">Marrón uniforme</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField fullWidth select label="Nivel de flexibilidad" defaultValue="media">
                <MenuItem value="alta">Alta</MenuItem>
                <MenuItem value="media">Media</MenuItem>
                <MenuItem value="baja">Baja</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField fullWidth label="Traslado de niveles" placeholder="Ej: mover nivel inferior a medio" />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Registro de incidentes"
                placeholder="Hongos, roturas, manchas"
              />
            </Grid>
          </Grid>
        </DashboardCard>

        <DashboardCard title="Bitácora rápida">
          <Card variant="outlined">
            <CardContent>
              <Typography variant="body2" color="text.secondary">
                Registra observaciones diarias para seguimiento histórico. Este bloque puede integrarse con fotos o checklist en el futuro.
              </Typography>
            </CardContent>
          </Card>
        </DashboardCard>
      </Stack>
    </PageContainer>
  );
};

export default ControlDiario;
