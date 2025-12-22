
import React from 'react';
import Header from './header';
import Heading from './heading';
import { Box, Card, Typography,Avatar } from '@mui/material';
import AgenticWorkflow from './AgenticWorkFlow';

import Filters from '../components/filters';
import ContactRateChart from '../components/contactRateChart';
import Table from '../components/table';
import SmartToyOutlined from '../assets/SmartToyOutlined.svg';
import { chartData, tableRows, channels, products, states } from '../utils/data';

const Dashboard = () => {
  const [filters, setFilters] = React.useState({
    channel: 'Online',
    product: 'SKU A',
    state: 'Karnataka',
  });

  const handleFilterChange = (partial) =>
    setFilters((prev) => ({ ...prev, ...partial }));

  // Filtered chart data
  const filteredChart = React.useMemo(() => {
    return chartData.filter((d) =>
      (!filters.channel || d.channel === filters.channel) &&
      (!filters.product || d.product === filters.product) &&
      (!filters.state || d.state === filters.state)
    );
  }, [filters]);

  // Filtered table data
  const filteredRows = React.useMemo(() => {
    return tableRows.filter((r) =>
      (!filters.channel || r.channel === filters.channel) &&
      (!filters.product || r.product === filters.product) &&
      (!filters.state || r.state === filters.state)
    );
  }, [filters]);

  return (
    <Box>
      <Header userRole="Sales Rep" />
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 5 }}>
        <Box>
          <Heading label="Dashboard" />
        </Box>

        <Box>        
        <Card
        elevation={0}
        sx={{
            p: 2,
            borderRadius: 2,
            border: '1px solid',
            borderColor: '#CBD5E0',
            backgroundColor: '#F8FAFC',
        }}
        >
        <Box
            sx={{
            display: 'flex',
            gap: 2,
            // flexWrap: 'wrap',
            }}
        >
            {/*  Chart */}
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 50%' }, minWidth: 0 }}>
                 <Typography variant="caption" sx={{ fontWeight: 400, fontSize:'14px', color:"#62748E", lineHeight:'56px'}}>
                    INSIGHTS(MOCK DATA)
                </Typography>
                <Card  elevation={0}
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            border: '1px solid',
                            borderColor: '#CBD5E0',
                            backgroundColor: '#FFFFFF',
                            height:'260px'
                        }}>
                 <ContactRateChart data={filteredChart} />
               </Card>
            </Box>

            {/*  Filters + Table */}
            <Box
            sx={{
                flex: { xs: '1 1 100%', md: '1 1 50%' },
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}
            >
            <Box sx={{display:'flex',justifyContent:'flex-end'}}>
                <Filters
                channel={filters.channel}
                product={filters.product}
                state={filters.state}
                onChange={handleFilterChange}
                channels={channels}
                products={products}
                states={states}
                />

            </Box>

            {/* <Divider sx={{ my: 1 }} /> */}

            <Table rows={filteredRows} />
            </Box>
        </Box>
        </Card>

        {/* Chatbot / Agentic Workflow section */}
         {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", mt: 2, mb:2 }}>
          <Avatar src={SmartToyOutlined}  variant="square" sx={{ width: 24, height: 24 , mr:1}} />
          {/* <InfoIcon sx={{ color: "#1976d2", mr: 1 }} /> */}
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Chat for live Insights</Typography>
        </Box>
        <Card
          elevation={0}
          sx={{
            borderRadius: 2,
            border: '1px solid',
            borderColor: '#CBD5E0',
            backgroundColor: '#F8FAFC',
            mt:2
          }}
        >
          <AgenticWorkflow />
        </Card>

        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
