import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import {
  ListItemIcon,
  ListItem,
  List,
  styled,
  ListItemText,
  useTheme,
} from '@mui/material';

const NavItem = ({ item, level = 1, pathDirect, onClick }) => {
  const Icon = item.icon;
  const theme = useTheme();
  const itemIcon = <Icon stroke={1.5} size="1.3rem" />;

  const successColor = theme.palette?.success?.main || '#2e7d32';
  const successBg = theme.palette?.success?.light || '#e8f5e9';

  const ListItemStyled = styled(ListItem)(() => ({
    whiteSpace: 'nowrap',
    marginBottom: '2px',
    padding: '8px 10px',
    borderRadius: '8px',
    paddingLeft: `${10 + level * 12}px`,
    backgroundColor: level > 1 ? 'transparent !important' : 'inherit',
    color: theme.palette.text.secondary,
    '&:hover': {
      backgroundColor: level > 1 ? successBg : theme.palette.primary.light,
      color: level > 1 ? successColor : theme.palette.primary.main,
    },
    '&.Mui-selected': {
      color: level > 1 ? successColor : 'white',
      backgroundColor: level > 1 ? successBg : theme.palette.primary.main,
      '&:hover': {
        backgroundColor: level > 1 ? successBg : theme.palette.primary.main,
        color: level > 1 ? successColor : 'white',
      },
    },
  }));

  return (
    <List component="li" disablePadding key={item.id}>
      <ListItemStyled
        button
        component={item.external ? 'a' : NavLink}
        to={item.href}
        href={item.external ? item.href : ''}
        disabled={item.disabled}
        selected={pathDirect === item.href}
        target={item.external ? '_blank' : ''}
        onClick={onClick}
      >
        <ListItemIcon
          sx={{
            minWidth: '36px',
            p: '3px 0',
            color: 'inherit',
          }}
        >
          {itemIcon}
        </ListItemIcon>
        <ListItemText>
          <>{item.title}</>
        </ListItemText>
      </ListItemStyled>
    </List>
  );
};

NavItem.propTypes = {
  item: PropTypes.object,
  level: PropTypes.number,
  pathDirect: PropTypes.any,
  onClick: PropTypes.func,
};

export default NavItem;
