import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import { useEffect, useState } from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import Chip from "@mui/material/Chip";

import { LineChart } from "@mui/x-charts/LineChart";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const base = import.meta.env.VITE_API_URL;

export default function AdminDashboard() {
  const [totalFines, setTotalFines] = useState(0);
  const { token } = useContext(AuthContext);
  const [mostBorrowedItems, setMostBorrowedItems] = useState({});
  const [borrowedItemspertype, setBorrowedItemspertype] = useState({});
  const [popularItems, setPopularItems] = useState([]);
  const [fineovertime, setFineovertime] = useState([]);
  const [membersWithMostBorrowings, setMembersWithMostBorrowings] = useState(
    {},
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response1 = await fetch(
          `${base}/ReportRepo/MostBorrowedItem`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        if (!response1.ok) {
          throw new Error(`HTTP Error: ${response1.status}`);
        }
        const data1 = await response1.json();
        console.log("Most Borrowed Items:", data1);
        setMostBorrowedItems(data1);

        const response2 = await fetch(
          `${base}/ReportRepo/TotalFines`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        if (!response2.ok) {
          throw new Error(`HTTP Error: ${response2.status}`);
        }
        const data2 = await response2.json();
        console.log("Total Fines:", data2);
        setTotalFines(data2.totalFines);

        const response3 = await fetch(
          `${base}/ReportRepo/BorrowedItemsPerType`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        if (!response3.ok) {
          throw new Error(`HTTP Error: ${response3.status}`);
        }
        const data3 = await response3.json();
        console.log("Borrowed Items Per Type:", data3);
        const book = data3.find((item) => item.itemType === "Book") || {
          totalBorrowed: 0,
        };
        const magazine = data3.find((item) => item.itemType === "Magazine") || {
          totalBorrowed: 0,
        };
        const newspaper = data3.find(
          (item) => item.itemType === "Newspaper",
        ) || { totalBorrowed: 0 };
        setBorrowedItemspertype({
          Book: book,
          Magazine: magazine,
          Newspaper: newspaper,
        });

        const response4 = await fetch(
          `${base}/ReportRepo/PopularItems`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        if (!response4.ok) {
          throw new Error(`HTTP Error: ${response4.status}`);
        }
        const data4 = await response4.json();
        setPopularItems(data4);

        const response5 = await fetch(
          `${base}/ReportRepo/FinesOverTime`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        if (!response5.ok) {
          throw new Error(`HTTP Error: ${response5.status}`);
        }
        const data5 = await response5.json();
        const chartData = data5.map((item) => ({
          ...item,
          date: new Date(item.date),
        }));
        setFineovertime(chartData);

        const response6 = await fetch(
          `${base}/ReportRepo/MembersWithMostBorrowings`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );
        if (!response6.ok) {
          throw new Error(`HTTP Error: ${response6.status}`);
        }
        const data6 = await response6.json();
        setMembersWithMostBorrowings(data6);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const iconStyle = {
    width: 48,
    height: 48,
    borderRadius: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  };

  const cardStyle = {
    p: { xs: 2, sm: 3 },
    height: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    borderRadius: 3,
    border: "1px solid #e2e8e5",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    transition: "0.2s ease",

    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "0 6px 16px rgba(0,0,0,0.07)",
    },
  };
  return (
    <Box sx={{ width: "100%", minWidth: 0, maxWidth: "100%" }}>
      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {/* Page Header */}
        <Grid size={12}>
          <Box sx={{ mb: 1 }}>
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: "0.75rem", sm: "0.85rem" },
                color: "rgb(175, 163, 51)",
              }}
            >
              LIBRARY ADMINISTRATION
            </Typography>
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: "1.125rem", sm: "1.5rem" } }}
            >
              Admin Dashboard
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Overview of library activity and performance
            </Typography>
          </Box>
        </Grid>

        {/* Total Fines */}
        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
          <Paper sx={cardStyle}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Total Fines
              </Typography>

              <Box
                sx={{
                  ...iconStyle,
                  backgroundColor: "#def2e0",
                  color: "#176c51",
                }}
              >
                <AccountBalanceWalletOutlinedIcon />
              </Box>
            </Box>

            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                color: "#176c51",
                overflowWrap: "anywhere",
              }}
            >
              ${totalFines ?? 0}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Total accumulated fines
            </Typography>
          </Paper>
        </Grid>

        {/* Most Borrowed Item */}
        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
          <Paper sx={cardStyle}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Most Borrowed Item
              </Typography>

              <Box
                sx={{
                  ...iconStyle,
                  backgroundColor: "#faf1d9",
                  color: "#b18a19",
                }}
              >
                <MenuBookOutlinedIcon />
              </Box>
            </Box>

            <Typography
              variant="h6"
              fontWeight={600}
              sx={{
                color: "#142b27",
                overflowWrap: "anywhere",
              }}
            >
              {mostBorrowedItems.title ?? "No data"}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1.5,
              }}
            >
              {mostBorrowedItems.itemType && (
                <Chip
                  label={mostBorrowedItems.itemType}
                  size="small"
                  sx={{
                    backgroundColor: "#def2e0",
                    color: "#176c51",
                    fontWeight: 500,
                  }}
                />
              )}

              <Typography variant="body2" color="text.secondary">
                {mostBorrowedItems.borrowCount ?? 0} Borrowings
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Top Member */}
        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
          <Paper sx={cardStyle}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Top Member
              </Typography>

              <Box
                sx={{
                  ...iconStyle,
                  backgroundColor: "#e8effc",
                  color: "#3b82f6",
                }}
              >
                <EmojiEventsOutlinedIcon />
              </Box>
            </Box>

            <Typography
              variant="h6"
              fontWeight={600}
              sx={{
                color: "#142b27",
                overflowWrap: "anywhere",
              }}
            >
              {membersWithMostBorrowings.name ?? "No data"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {membersWithMostBorrowings.borrowCount ?? 0} Borrowings
            </Typography>
          </Paper>
        </Grid>

        {/* Borrowings Chart */}
        <Grid size={{ xs: 12, lg: 6 }} sx={{ minWidth: 0 }}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              height: "100%",
              minWidth: 0,
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              Borrowed Items Per Type
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ width: "100%", minWidth: 0, overflowX: "auto" }}>
              <Box sx={{ minWidth: { xs: 400, sm: 0 }, width: "100%" }}>
                <BarChart
                  hideLegend
                  xAxis={[
                    {
                      data: ["Book", "Magazine", "Newspaper"],
                      scaleType: "band",
                      colorMap: {
                        type: "ordinal",
                        values: ["Book", "Magazine", "Newspaper"],
                        colors: ["#176c51", "#D4A017", "#3B82F6"],
                      },
                    },
                  ]}
                  borderRadius={10}
                  series={[
                    {
                      label: "Borrowings",
                      data: [
                        borrowedItemspertype.Book?.totalBorrowed ?? 0,
                        borrowedItemspertype.Magazine?.totalBorrowed ?? 0,
                        borrowedItemspertype.Newspaper?.totalBorrowed ?? 0,
                      ],
                    },
                  ]}
                  height={300}
                />
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Fines Chart */}
        <Grid size={{ xs: 12, lg: 6 }} sx={{ minWidth: 0 }}>
          <Paper
            sx={{
              p: { xs: 2, sm: 3 },
              borderRadius: 3,
              height: "100%",
              minWidth: 0,
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              Fines Over Time
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ width: "100%", minWidth: 0, overflowX: "auto" }}>
              <Box sx={{ minWidth: { xs: 400, sm: 0 }, width: "100%" }}>
                <LineChart
                  xAxis={[
                    {
                      data: fineovertime.map((item) => item.date),
                      scaleType: "time",
                      valueFormatter: (date) =>
                        date instanceof Date && !isNaN(date)
                          ? date.toLocaleDateString()
                          : "",
                    },
                  ]}
                  series={[
                    {
                      label: "Fines",
                      data: fineovertime.map((item) => item.totalFine),
                      color: "#176c51",
                    },
                  ]}
                  height={300}
                  grid={{ vertical: true, horizontal: true }}
                />
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Popular Items Table */}
        <Grid size={12} sx={{ minWidth: 0 }}>
          <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, minWidth: 0 }}>
            <Typography variant="h6" fontWeight="bold">
              Popular Items
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Most frequently borrowed library items
            </Typography>

            <TableContainer
              sx={{ width: "100%", maxWidth: "100%", overflowX: "auto" }}
            >
              <Table sx={{ minWidth: 550 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Title</TableCell>
                    <TableCell>Item Type</TableCell>
                    <TableCell align="right">Borrow Count</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {popularItems.map((row) => (
                    <TableRow hover key={row.id}>
                      <TableCell>{row.id}</TableCell>
                      <TableCell>{row.title}</TableCell>
                      <TableCell>{row.itemType}</TableCell>
                      <TableCell align="right">{row.borrowCount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
