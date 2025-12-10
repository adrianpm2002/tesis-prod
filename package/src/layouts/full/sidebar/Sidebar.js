import { useMediaQuery, Box, Drawer, Typography } from '@mui/material';
import SidebarItems from './SidebarItems';
import { Upgrade } from './Updrade';
import { Sidebar } from 'react-mui-sidebar';

const brandLogo = '/logo.ico';

const MSidebar = (props) => {

  const lgUp = useMediaQuery((theme) => theme.breakpoints.up("lg"));
  const sidebarWidth = '270px';

  // Custom CSS for short scrollbar
  const scrollbarStyles = {
    '&::-webkit-scrollbar': {
      width: '7px',

    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: '#eff2f7',
      borderRadius: '15px',
    },
  };


  if (lgUp) {
    return (
      <Box
        sx={{
          width: sidebarWidth,
          flexShrink: 0,
        }}
      >
        {/* ------------------------------------------- */}
        {/* Sidebar for desktop */}
        {/* ------------------------------------------- */}
        <Drawer
          anchor="left"
          open={props.isSidebarOpen}
          variant="permanent"
          PaperProps={{
            sx: {
              boxSizing: 'border-box',
              ...scrollbarStyles,
            },
          }}
        >
          {/* ------------------------------------------- */}
          {/* Sidebar Box */}
          {/* ------------------------------------------- */}
          <Box
            sx={{
              height: '100%',
            }}
          >

            <Sidebar
              width={'270px'}
              collapsewidth="80px"
              open={props.isSidebarOpen}
              themeColor="#5d87ff"
              themeSecondaryColor="#49beff"
              showProfile={false}
            >
              {/* ------------------------------------------- */}
              {/* Brand */}
              {/* ------------------------------------------- */}
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={1.5}
                px={2}
                py={2}
              >
                <Box
                  component="img"
                  src={brandLogo}
                  alt="Cosecha Segura logo"
                  sx={{ height: 32, width: 32, objectFit: 'contain', flexShrink: 0 }}
                />
                <Typography variant="h4" fontWeight={700} noWrap>
                  Cosecha Segura
                </Typography>
              </Box>
              <Box>
                {/* ------------------------------------------- */}
                {/* Sidebar Items */}
                {/* ------------------------------------------- */}
                <SidebarItems />
                <Upgrade />
              </Box>
            </Sidebar >
          </Box>
        </Drawer >
      </Box >
    );
  }
  return (
    <Drawer
      anchor="left"
      open={props.isMobileSidebarOpen}
      onClose={props.onSidebarClose}
      variant="temporary"
      PaperProps={{
        sx: {

          boxShadow: (theme) => theme.shadows[8],
          ...scrollbarStyles,
        },
      }}
    >
      <Sidebar
        width={'270px'}
        collapsewidth="80px"
        isCollapse={false}
        mode="light"
        direction="ltr"
        themeColor="#5d87ff"
        themeSecondaryColor="#49beff"
        showProfile={false}
      >
        {/* ------------------------------------------- */}
        {/* Brand */}
        {/* ------------------------------------------- */}

        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          gap={1.5}
          px={2}
          py={2}
        >
          <Box
            component="img"
            src={brandLogo}
            alt="Cosecha Segura logo"
            sx={{ height: 28, width: 28, objectFit: 'contain', flexShrink: 0 }}
          />
          <Typography variant="subtitle1" fontWeight={700} noWrap>
            Cosecha Segura
          </Typography>
        </Box>

        {/* ------------------------------------------- */}
        {/* Sidebar For Mobile */}
        {/* ------------------------------------------- */}
        <SidebarItems />
        <Upgrade />
      </Sidebar>
    </Drawer>
  );
};
export default MSidebar;
