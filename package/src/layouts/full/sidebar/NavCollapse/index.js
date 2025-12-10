import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { List, ListItem, ListItemIcon, ListItemText, Collapse, styled, useTheme } from '@mui/material';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import NavItem from '../NavItem';

const NavCollapse = ({ item, level = 1, pathDirect }) => {
  const theme = useTheme();
  const Icon = item.icon;
  const itemIcon = <Icon stroke={1.5} size="1.3rem" />;

  const isActive = useMemo(
    () => item.children?.some((child) => child.href === pathDirect),
    [item.children, pathDirect]
  );

  const [open, setOpen] = useState(isActive);

  const ListItemStyled = styled(ListItem)(() => ({
    whiteSpace: 'nowrap',
    marginBottom: '2px',
    padding: '8px 10px',
    borderRadius: '8px',
    paddingLeft: `${10 + level * 12}px`,
    backgroundColor: level > 1 ? 'transparent !important' : 'inherit',
    color: theme.palette.text.secondary,
    '&:hover': {
      backgroundColor: theme.palette.primary.light,
      color: theme.palette.primary.main,
    },
    '&.Mui-selected': {
      color: 'white',
      backgroundColor: theme.palette.primary.main,
      '&:hover': {
        backgroundColor: theme.palette.primary.main,
        color: 'white',
      },
    },
  }));

  const toggleOpen = () => setOpen((prev) => !prev);

  return (
    <List component="li" disablePadding key={item.id}>
      <ListItemStyled button onClick={toggleOpen} selected={isActive}>
        <ListItemIcon
          sx={{
            minWidth: '36px',
            p: '3px 0',
            color: 'inherit',
          }}
        >
          {itemIcon}
        </ListItemIcon>
        <ListItemText primary={item.title} />
        {open ? (
          <IconChevronUp size="1rem" stroke={1.5} />
        ) : (
          <IconChevronDown size="1rem" stroke={1.5} />
        )}
      </ListItemStyled>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List disablePadding>
          {item.children?.map((child) => (
            <NavItem
              item={child}
              key={child.id}
              level={level + 1}
              pathDirect={pathDirect}
              onClick={() => setOpen(true)}
            />
          ))}
        </List>
      </Collapse>
    </List>
  );
};

NavCollapse.propTypes = {
  item: PropTypes.object,
  level: PropTypes.number,
  pathDirect: PropTypes.any,
};

export default NavCollapse;
