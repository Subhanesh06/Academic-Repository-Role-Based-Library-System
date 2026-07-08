import React from 'react';
import * as FaIcons from 'react-icons/fa';
import * as AiIcons from 'react-icons/ai';
import * as IoIcons from 'react-icons/io';
import * as CgIcons from "react-icons/cg";

export const SidebarData = [
  {
    title: 'Journal',
    path: '/JANGO',
    icon: <IoIcons.IoIosPaper />,
    cName: 'nav-text'
  },
 
  {
    title: 'add journal',
    path: '/Add',
    icon: <IoIcons.IoIosJournal  />,
    cName: 'nav-text'
  },
  {
    title: 'Profile',
    path: '/Profile',
    icon: <CgIcons.CgProfile />,
    cName: 'nav-text'
  },
  {
    title: 'Messages',
    path: '/messages',
    icon: <FaIcons.FaEnvelopeOpenText />,
    cName: 'nav-text'
  },
  {
    title: 'Log-out',
    path: '/',
    icon: <IoIcons.IoIosLogOut  />,
    cName: 'nav-text'
  }
  
  
];