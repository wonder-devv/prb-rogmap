import React, { useContext } from 'react'
import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableHead from '@material-ui/core/TableHead'
import TableRow from '@material-ui/core/TableRow'

import { Box, Flex, Text } from '../elements'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { Theme, MediaQueries as Mq, styled } from '../../styles/settings'
import { NetworkUser } from '../../types'
import { useTheme } from '../../hooks/useTheme'
import Tooltip from '../atoms/ToolTip'
import { formatNumber } from '../../utils/formatting'

// TODO: REMOVE AFTER BETA

const styles = {
  headerRow: {
    backgroundColor: 'rgb(251, 251, 251)',
    fontFamily: Theme.fonts.secondary,
    fontSize: Theme.fontSizes[1],
    width: '33%',
    paddingLeft: '24px',
    paddingRight: '24px',
  },
  bodyRow: {
    fontFamily: Theme.fonts.secondary,
    fontSize: Theme.fontSizes[0],
    color: Theme.colors.fontTertiary,
    width: '33%',
    paddingLeft: '24px',
    paddingRight: '24px',
  },
  bodyRowCurrentUser: {
    color: Theme.colors.black,
  },
}

const TableContainerDesktop = styled(TableContainer)`
  display: none;

  ${Mq.sm} {
    display: block;
  }
`

const TableContainerMobile = styled(TableContainer)`
  display: block;

  ${Mq.sm} {
    display: none;
  }
`

interface IGenerateTableHeadProps {
  isMyNetworkSection?: boolean
  isMobileView?: boolean
}

interface IGenerateTableBodyProps {
  isMobileView?: boolean
  users?: NetworkUser[]
}

const Leaderboard: React.FC = () => {
  const { leaderBoard, vitalStats, rank } = useContext(CurrentUserContext)
  const { fonts } = useTheme()

  const generateTableHead = ({ isMyNetworkSection, isMobileView }: IGenerateTableHeadProps) => (
    <TableHead>
      <TableRow>
        <TableCell style={styles.headerRow}>
          {isMyNetworkSection ? 'Leaderboard' : 'Top three'}
        </TableCell>
        {!isMobileView && (
          <TableCell style={styles.headerRow} align="center">
            Total network
          </TableCell>
        )}
        <TableCell style={styles.headerRow} align="right">
          Potential VITAL Score
        </TableCell>
      </TableRow>
    </TableHead>
  )

  const generateTableBody = ({ users, isMobileView }: IGenerateTableBodyProps) => (
    <TableBody>
      {users?.map((user) => (
        <TableRow key={Math.random()}>
          <TableCell
            style={Object.assign(
              {},
              styles.bodyRow,
              user.isLoggedInUser ? styles.bodyRowCurrentUser : {},
            )}
          >
            {`${formatNumber(user.rank ?? 0)} ${user.isLoggedInUser ? '(You)' : ''}`}
          </TableCell>
          {!isMobileView && (
            <TableCell style={styles.bodyRow} align="center">
              {formatNumber(user.totalNetwork ?? 0)}
            </TableCell>
          )}
          <TableCell style={styles.bodyRow} align="right">
            {formatNumber(user.vitalScore ?? 0)}
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  )

  return (
    <Box>
      <Box
        backgroundColor="#2F333B"
        height={['max-content', 'max-content', 'max-content', '340px']}
        width="100%"
        overflow="hidden"
      >
        <Flex
          flexDirection={['column', 'column', 'column', 'row']}
          mx="auto"
          justifyContent="center"
          pt={[6, 6, 6, 8]}
        >
          <Flex
            flexDirection="column"
            alignItems="center"
            mb={[6, 6, 6, 0]}
            width={['auto', 'auto', 'auto', '25%', '20%']}
          >
            <Flex>
              <Text color="white" fontSize="20px">
                Your rank
              </Text>
              <Box ml={1}>
                <Tooltip label="your rank" message="Your position on the leaderboard" />
              </Box>
            </Flex>
            <Text color="white" fontSize="40px">
              {formatNumber(rank ?? 0)}
            </Text>
          </Flex>
          <Flex
            flexDirection="column"
            alignItems="center"
            mb={[6, 6, 6, 0]}
            width={['auto', 'auto', 'auto', '25%', '20%']}
          >
            <Flex>
              <Text color="white" fontSize="20px">
                Total network
              </Text>
              <Box ml={1}>
                <Tooltip
                  label="total network"
                  message="The total number of people that have signed up under you, three tiers out. This includes people you sign up to VITAL, the people they sign up and even the people those people sign up too."
                />
              </Box>
            </Flex>

            <Text color="white" fontSize="40px">
              {formatNumber(leaderBoard?.totalNetwork ?? 0)}
            </Text>
          </Flex>
          <Flex
            flexDirection="column"
            alignItems="center"
            mb={[6, 6, 6, 0]}
            width={['auto', 'auto', 'auto', '25%', '20%']}
          >
            <Flex>
              <Text color="white" fontSize="20px">
                Potential VITAL Score
              </Text>
              <Box ml={1}>
                <Tooltip
                  label="Potential VITAL Score"
                  message="This is what your VITAL Score will be if you and all your approved referrals have accounts that are active and in good standing. 
                  Active means you, and your referrals make at least 1 transaction on your VITAL Card."
                />
              </Box>
            </Flex>
            <Text color="white" fontSize="40px">
              {formatNumber(vitalStats?.vitalScore ?? 0)}
            </Text>
          </Flex>
        </Flex>
      </Box>
      <Box
        width="100%"
        maxWidth={['100%', '100%', '100%', '100%', '100%', '900px']}
        mx="auto"
        backgroundColor="white"
        mt={[0, 0, 0, '-160px']}
        mb={2}
        pt={[6, 6, 6, 8]}
        px={[0, 0, 0, 0, 0, 4]}
        pb={6}
        sx={{
          boxShadow: '0 1px 20px 0px rgb(0 0 0 / 10%)',
        }}
      >
        <Text fontFamily={fonts.tertiary} color="#4B4B4B" fontSize="32px" textAlign="center" mb={3}>
          Leaderboard
        </Text>
        <Text fontFamily={fonts.secondary} color="#4B4B4B" fontSize="18px" textAlign="center">
          {`You are currently ranked number ${formatNumber(rank ?? 0)} out of ${formatNumber(
            leaderBoard?.totalUsers ?? 0,
          )} VITAL members.`}
        </Text>
        <Box
          sx={{
            background: '#36d4fb',
            height: '2px',
            width: '100%',
            borderRadius: '4px',
            marginTop: '64px',
          }}
        />
        <TableContainerDesktop>
          <Table>
            {generateTableHead({})}
            {generateTableBody({ users: leaderBoard?.topThree })}
          </Table>
        </TableContainerDesktop>
        <TableContainerDesktop>
          <Table>
            {generateTableHead({ isMyNetworkSection: true })}
            {generateTableBody({ users: leaderBoard?.myNetwork })}
          </Table>
        </TableContainerDesktop>
        <TableContainerMobile>
          <Table>
            {generateTableHead({ isMobileView: true })}
            {generateTableBody({ users: leaderBoard?.topThree, isMobileView: true })}
          </Table>
        </TableContainerMobile>
        <TableContainerMobile>
          <Table>
            {generateTableHead({ isMyNetworkSection: true, isMobileView: true })}
            {generateTableBody({ users: leaderBoard?.myNetwork, isMobileView: true })}
          </Table>
        </TableContainerMobile>
      </Box>
    </Box>
  )
}

export default Leaderboard
