import { Accordion, AccordionDetails, AccordionSummary, Box, Stack, styled, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Breadcrumb, SimpleCard } from 'app/components';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },

  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' },
  },
}));

const DATA = [
  { id: 1, title: 'Create NFT Key' },
  { id: 2, title: 'Create Video or Music' },
  { id: 3, title: 'Create Gated Video with your NFT Key' },
  { id: 4, title: 'Sell your NFT Key with MST' },
  { id: 5, title: 'Purchase other\'s NFT Key with MST' },
  { id: 6, title: 'Access other\'s Gated Video using NFT Key' },
  { id: 7, title: 'Purchase more MST using credit card.' },
  { id: 8, title: 'Get Paid with MST' },
  { id: 9, title: 'Make more money for creating more and more videos and gated content.' },
];

const AppGuide = () => {
  return (
    <Container>
      <Box className='breadcrumb'>
        <Breadcrumb routeSegments={[{ name: 'Contents' }, { name: 'Guide' }]} />
      </Box>

      <Stack spacing={3}>
        <SimpleCard title='simple expansion panel'>
          {DATA.map((item, index) =>
            <Accordion key={index}>
              <AccordionSummary id={item.id} expandIcon={<ExpandMoreIcon />} aria-controls='panel2a-content'>
                <Typography className='heading' variant='subtitle1'>{item.title}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant='caption'></Typography>
              </AccordionDetails>
            </Accordion>
          )}
        </SimpleCard>
      </Stack>
    </Container>
  );
};

export default AppGuide;
