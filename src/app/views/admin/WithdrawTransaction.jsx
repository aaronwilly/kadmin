import { useEffect, useState } from 'react';
import { Box, FormControl, InputLabel, MenuItem, Select, styled } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import { GetLastMonthTransactions, GetMonthlyTransactions, GetSumBalances, GetThisMonthTransactions } from 'app/common/api';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' },
  },
}));

const selectStyle = {
  minWidth: '120px',
  position: 'absolute',
  top: 12,
  right: 16,
};

const Categories = ['This Month', 'Last Month', 'Monthly'];

const WithdrawTransaction = () => {

  const [sumBalance, setSumBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [category, setCategory] = useState(Categories[0]);

  useEffect(() => {
    const loadData = async () => {
      const response = await GetSumBalances();
      response && setSumBalance(response);
    }

    loadData().then();
  }, [])

  useEffect(() => {
    const loadTransactions = async () => {
      if (category === Categories[0]) {
        const response = await GetThisMonthTransactions({ type: 'withdraw' });
        response && setTransactions(response);
      }
      if (category === Categories[1]) {
        const response = await GetLastMonthTransactions({ type: 'withdraw' });
        response && setTransactions(response);
      }
      if (category === Categories[2]) {
        const response = await GetMonthlyTransactions({ type: 'withdraw' });
        response && setTransactions(response);
      }
    }

    loadTransactions().then();
  }, [category])

  const handleCategory = (event) => {
    setCategory(event.target.value);
  };

  console.log('transactions ==> ', transactions)

  // const labels = useMemo(() => {
  //   return Object.keys(transactions)
  // }, [transactions]);

  // const data = useMemo(() => {
  //   return {
  //     labels,
  //     datasets: [
  //       {
  //         label: 'Amount',
  //         data: Object.values(transactions),
  //         backgroundColor: 'rgba(255, 99, 132, 0.5)',
  //       },
  //     ],
  //   }
  // }, [labels, transactions])

  return (
    <Container>
      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Admin', path: '/admin/admins' }, { name: 'Withdraw' }]} />
      </Box>

      <SimpleCard title={`Total Balance ${sumBalance} (MST)`}>
        <Box sx={selectStyle}>
          <FormControl fullWidth>
            <InputLabel id='demo-simple-select-label'>Category</InputLabel>
            <Select label='Category' value={category} onChange={handleCategory}>
              {Categories.map((item, index) => (
                <MenuItem key={index} value={item}>{item}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        {/* <Bar options={options} data={data} /> */}
      </SimpleCard>
    </Container>
  )
}

export default WithdrawTransaction;
