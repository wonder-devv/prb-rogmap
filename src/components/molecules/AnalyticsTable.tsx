import React, { useContext } from 'react'
import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableHead from '@material-ui/core/TableHead'
import TableRow from '@material-ui/core/TableRow'

import { Flex, Text } from '../elements'
import { Theme } from '../../styles/settings'
import { useTheme } from '../../hooks/useTheme'
import { formatNumber } from '../../utils/formatting'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { AnalyticsMediaData } from '../../types'

// TODO: REMOVE AFTER BETA

const styles = {
  headerRow: {
    backgroundColor: 'rgb(251, 251, 251)',
    fontFamily: Theme.fonts.secondary_book,
    fontSize: Theme.fontSizes[0],
    color: Theme.colors.fontTertiary,
    width: '25%',
    padding: '24px',
    paddingLeft: 0,
    border: 'none',
  },
  bodyRow: {
    fontFamily: Theme.fonts.secondary_book,
    fontSize: '14px',
    color: Theme.colors.black,
    width: '25%',
    padding: '24px',
    paddingLeft: 0,
  },
}

interface IGenerateTableBodyProps {
  analyticsData?: AnalyticsMediaData[]
}

const AnalyticsTable: React.FC = () => {
  const { colors, fonts } = useTheme()
  const { analytics } = useContext(CurrentUserContext)

  const generateTableHead = () => (
    <TableHead>
      <TableRow>
        <TableCell style={{ ...styles.headerRow, paddingLeft: 24 }}></TableCell>

        <TableCell style={styles.headerRow}>Unique visitors</TableCell>
        <TableCell style={styles.headerRow}>Signups</TableCell>
        <TableCell style={{ ...styles.headerRow, paddingRight: 0 }}>Conversion rate</TableCell>
      </TableRow>
    </TableHead>
  )

  const generateTableBody = ({ analyticsData }: IGenerateTableBodyProps) => (
    <TableBody>
      {analyticsData?.map((data) => {
        const style =
          data.label === 'Total'
            ? {
                ...styles.bodyRow,
                fontFamily: fonts.primary,
                paddingTop: 18,
                paddingBottom: 18,
                border: 'none',
              }
            : styles.bodyRow

        return (
          <TableRow
            key={Math.random()}
            style={data.label === 'Total' ? { boxShadow: '0 1px 20px 0px rgb(0 0 0 / 10%)' } : {}}
          >
            <TableCell style={{ ...style, color: colors.fontTertiary, paddingLeft: 24 }}>
              {data.label}
            </TableCell>

            <TableCell style={{ ...style, fontSize: data.label === 'Total' ? 24 : 16 }}>
              {formatNumber(data.uniqueVisitors ?? 0)}
            </TableCell>
            <TableCell style={{ ...style, fontSize: data.label === 'Total' ? 24 : 16 }}>
              {formatNumber(data.signups ?? 0)}
            </TableCell>
            <TableCell style={{ ...style, fontSize: data.label === 'Total' ? 24 : 16 }}>
              {data.conversionRate?.toFixed(2) ?? 0}%
            </TableCell>
          </TableRow>
        )
      })}
    </TableBody>
  )

  // TODO: IMPLEMENT LAST UPDATE
  const timeSinceUpdate = 'just now'
  return (
    <Flex
      flexDirection="column"
      alignItems="center"
      width="100%"
      maxWidth={['100%', '100%', '100%', '100%', '100%', '900px']}
      mx="auto"
      mb={2}
      pt={[6, 6, 6, 8]}
      px={[0, 0, 0, 0, 0, 4]}
      pb={6}
    >
      <Text
        fontFamily={fonts.tertiary}
        color={colors.header}
        fontSize="32px"
        textAlign="center"
        mb="14px"
      >
        VITAL Referral Analytics
      </Text>
      <Text
        fontFamily={fonts.secondary}
        color={colors.header}
        fontSize="12px"
        textAlign="center"
        mb={[4, 8]}
      >
        All time. Last updated {timeSinceUpdate}
      </Text>
      {analytics !== null && (
        <TableContainer classes={{ root: 'overflow-x-initial' }}>
          <Table>
            {generateTableHead()}
            {generateTableBody({
              analyticsData: [
                {
                  label: 'Total',
                  uniqueVisitors: analytics.totalUniqueVisitors,
                  signups: analytics.totalSignups,
                  conversionRate: analytics.totalconversionRate,
                },
                ...analytics?.byMedia,
              ],
            })}
          </Table>
        </TableContainer>
      )}
    </Flex>
  )
}

export default AnalyticsTable
