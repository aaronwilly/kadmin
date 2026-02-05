import { useEffect, useState } from 'react';
import {
  Box,
  Breadcrumbs,
  Card,
  colors,
  MenuItem,
  Select,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import { GetKeysTransfer } from 'app/common/api';
import moment from 'moment';
import UtilService from 'app/utils/utilService';
import { DEMO_AVATAR } from 'keys';
import { NavLink } from 'react-router-dom';

const CardHeader = styled(Box)(() => ({
  display: 'flex',
  paddingLeft: '24px',
  paddingRight: '24px',
  marginBottom: '12px',
  alignItems: 'center',
  justifyContent: 'space-between',
}));

const Title = styled('span')(() => ({
  fontSize: '1rem',
  fontWeight: '500',
  textTransform: 'capitalize',
}));

const ProductTable = styled(Table)(() => ({
  minWidth: 400,
  whiteSpace: 'pre',
  '& small': {
    width: 50,
    height: 15,
    borderRadius: 500,
    boxShadow: '0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)',
  },
  '& td': { borderBottom: 'none' },
  '& td:first-of-type': { paddingLeft: '16px !important' },
}));

const Avatar = styled('img')(() => ({
  width: '70px',
  height: '70px',
  borderRadius: '35px',
  marginRight: '4px',
  backgroundColor: '#000'
}));

const Img = styled('img')(() => ({
  width: '80px',
  height: '120px',
  marginRight: '12px',
}));

const Container = styled("div")(({ theme }) => ({
  height: 700,
  margin: 30,

  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));


const Admin = () => {

  const [limit, setLimit] = useState(10)
  const [klikPasses, setKlikPasses] = useState([]);

  useEffect(() => {
    loadKlikPasses().then()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit])

  const loadKlikPasses = async () => {
    const response = await GetKeysTransfer({ limits: limit });
    response && setKlikPasses(response)
  }

  return (

    <Container>
      <Box className="breadcrumb">
        <Breadcrumbs routeSegments={[{ name: "Admin" }, { name: "Admins" }]} />
      </Box>


      <Card elevation={3} sx={{ pt: '20px', mb: 3 }}>
        <CardHeader>
          <Title>Recent selling Keys</Title>
          <Select size='small' defaultValue={limit} onChange={(e) => setLimit(e.target.value)}>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={50}>50</MenuItem>
            <MenuItem value={100}>100</MenuItem>
          </Select>
        </CardHeader>

        <Box overflow='auto'>
          <ProductTable>
            <TableHead>
              <TableRow>
                <TableCell sx={{ px: 4 }} colSpan={4}>Token Id</TableCell>
                <TableCell sx={{ px: 0 }} width={100} colSpan={2}>Price</TableCell>
                <TableCell align='center' width={150} sx={{ px: 0 }} colSpan={2}>Seller</TableCell>
                <TableCell align='center' width={150} sx={{ px: 0 }} colSpan={2}>Buyer</TableCell>
                <TableCell sx={{ px: 0 }} width={200} colSpan={2}>Date</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {klikPasses.map((item, index) => (
                <TableRow key={index}>

                  <TableCell colSpan={4} align='left' sx={{ px: 0, textTransform: 'capitalize' }}>
                    <Box display='flex' alignItems='center'>
                      <Img src={item.klikpass.thumbnail} />
                      {item?.token_id}
                    </Box>
                  </TableCell>

                  <TableCell align='left' colSpan={2} sx={{ px: 0, textTransform: 'capitalize' }}>{item?.price}</TableCell>

                  <TableCell align='center' sx={{ px: 0 }} colSpan={2}>
                    <NavLink to={`/contents/users/${item?.fromUser?.account}`}>
                      <Avatar src={item.fromUser?.avatar || DEMO_AVATAR} /> <br />
                      <div style={{ color: colors.blue[700] }}>
                        {UtilService.fullName(item?.fromUser)}
                      </div>
                    </NavLink>
                  </TableCell>

                  <TableCell align='center' sx={{ px: 0 }} colSpan={2}>
                    <NavLink to={`/contents/users/${item?.toUser?.account}`}>
                      <Avatar src={item.toUser?.avatar || DEMO_AVATAR} /><br />
                      <div style={{ color: colors.blue[700] }}>
                        {UtilService.fullName(item?.toUser)}
                      </div>
                    </NavLink>
                  </TableCell>

                  <TableCell>{moment(item?.createdAt).fromNow()}</TableCell>
                  {/* <TableCell align='center'>
                  <IconButton onClick={() => { onDelete(item._id) }}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell> */}
                </TableRow>
              ))}
            </TableBody>
          </ProductTable>
        </Box>
      </Card>

    </Container>
  );
};

export default Admin;
