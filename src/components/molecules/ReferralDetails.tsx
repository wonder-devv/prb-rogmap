import { uniqBy } from 'lodash'
import React, { useContext, useEffect, useState } from 'react'
import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableHead from '@material-ui/core/TableHead'
import TableRow from '@material-ui/core/TableRow'

import { AuthContext } from '../../contexts/AuthContext'
import { Box, Flex, Text } from '../elements'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { getReferrals } from '../../utils/api'
import { NetworkUser } from '../../types'
import { Theme, MediaQueries as Mq, styled } from '../../styles/settings'
import { useTheme } from '../../hooks/useTheme'
import icons from '../icons'

import Icon from '../atoms/Icon'
import Tooltip from '../atoms/ToolTip'
import { formatNumber, toTitleCase } from '../../utils/formatting'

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

const ReferralDetails: React.FC = () => {
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [allReferralsFetched, setAllReferralsFetched] = useState(false)
  const { referredUsers, setReferredUsers } = useContext(CurrentUserContext)
  const { logout } = useContext(AuthContext)
  const { fonts } = useTheme()

  useEffect(() => {
    if (!allReferralsFetched && !loading) {
      getRefferedUsers()
    }
  }, [allReferralsFetched, page, referredUsers, loading])

  const getRefferedUsers = async () => {
    setLoading(true)
    try {
      const referredUsersResponse = await getReferrals(page)
      if (referredUsersResponse.status === 401) {
        logout()
      } else if (referredUsersResponse.status === 200) {
        const responseJSON = await referredUsersResponse.json()

        if (!!responseJSON.data && !!responseJSON.data.Referrals) {
          setReferredUsers(
            uniqBy(
              [
                ...(referredUsers ?? []),
                ...responseJSON.data.Referrals.map((ref: Record<string, string | number>) => ({
                  firstName: ref.FirstName,
                  lastName: ref.LastName,
                  email: ref.Email,
                  dateJoined: !!ref.ActivatedOn ? getDateJoined(ref.ActivatedOn.toString()) : null,
                  scoreContribution: ref.ScoreContributionPending,
                  isOnWaitlist: ref.InWaitlist === 1,
                })),
              ],
              'email',
            ),
          )

          const recordCount = responseJSON.data.Referrals?.[0]?.RecordCount ?? 0
          if (recordCount === referredUsers?.length || recordCount === 0) {
            setAllReferralsFetched(true)
          } else {
            setPage(page + 1)
          }
        }
      } else {
        logout()
      }
    } catch (err) {
      logout()
    } finally {
      setLoading(false)
    }
  }

  const getDateJoined = (dateString: String) => {
    const date = new Date(dateString.replace(/-/g, '/'))
    return `${toTitleCase(
      date.toLocaleString('default', {
        month: 'short',
      }),
    )} ${date.getDate()}, ${date.getFullYear()}`
  }

  const generateTableHead = ({ isMobileView }: IGenerateTableHeadProps) => (
    <TableHead>
      <TableRow>
        <TableCell style={styles.headerRow}>Referral</TableCell>
        {!isMobileView && (
          <TableCell style={styles.headerRow} align="center">
            Joined
          </TableCell>
        )}
        <TableCell style={styles.headerRow} align="right">
          <Flex width="180px" ml="auto">
            Potential points earned
            <Box ml={1} mt="4px">
              <Tooltip
                label="Potential points earned"
                message="The potential contribution that this person will make to your VITAL Score once they become active as well as any referrals under them 2. You get 4 points for signing them up, 2 points for everyone they sign up, and 1 point for everyone that those people sign up. Each referral must be active (make at least 1 transaction on their VITAL Card) to be counted towards your score."
              />
            </Box>
          </Flex>
        </TableCell>
      </TableRow>
    </TableHead>
  )

  const generateTableBody = ({ isMobileView }: IGenerateTableBodyProps) => (
    <TableBody>
      {referredUsers?.map((ref) => (
        <TableRow key={`${ref.email} ${ref.dateJoined}`}>
          {isMobileView && ref.isOnWaitlist ? (
            <TableCell style={styles.bodyRow}>
              <Flex flexDirection="column">
                {!!ref.firstName && !!ref.lastName ? (
                  <Text mr={3}> {`${ref.firstName} ${ref.lastName}`}</Text>
                ) : (
                  <Text> {ref.email}</Text>
                )}

                <Flex mt="4px">
                  <Box>
                    <Icon icon={icons['ic_timer']} width={11} height={8} />
                  </Box>
                  <Text color="#1B9BD2" ml={1}>
                    Waitlist
                  </Text>
                </Flex>
              </Flex>
            </TableCell>
          ) : (
            <TableCell style={Object.assign({}, styles.bodyRow)}>
              {!!ref.firstName && !!ref.lastName ? (
                <Text> {`${ref.firstName} ${ref.lastName}`}</Text>
              ) : (
                <Text> {ref.email}</Text>
              )}
            </TableCell>
          )}

          {!isMobileView && ref.isOnWaitlist ? (
            <TableCell style={styles.bodyRow} align="center">
              <Flex justifyContent="center" alignItems="center">
                <Icon icon={icons['ic_timer']} width={11} height={8} />
                <Text color="#1B9BD2" ml={1}>
                  Waitlist
                </Text>
              </Flex>
            </TableCell>
          ) : !isMobileView ? (
            <TableCell style={styles.bodyRow} align="center">
              <Text> {ref.dateJoined}</Text>
            </TableCell>
          ) : null}
          <TableCell style={styles.bodyRow} align="right">
            <Text> {formatNumber(ref.scoreContribution ?? 0)}</Text>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  )

  return (
    <Box>
      <Box backgroundColor="#2F333B" height={['0px', '0px', '0px', '240px']} width="100%" />

      <Box
        width="100%"
        maxWidth={['100%', '100%', '100%', '100%', '100%', '900px']}
        mx="auto"
        backgroundColor="white"
        pt={[6, 6, 6, 8]}
        px={[0, 0, 0, 0, 0, 4]}
        mt={[0, 0, 0, '-160px']}
        mb={2}
        pb={6}
        sx={{
          boxShadow: '0 1px 20px 0px rgb(0 0 0 / 10%)',
        }}
      >
        <Text
          fontFamily={fonts.secondary}
          color="#4B4B4B"
          fontSize={['16px', '16px', '24px']}
          textAlign="center"
          mb={3}
          lineHeight="1.5"
          px={[4, 4, 4, 3]}
        >
          This is a list of people you directly referred that were approved for a VITAL Card or are
          currently in the waitlist and yet to apply. Only approved referrals contribute to your
          VITAL Score.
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
            {generateTableBody({})}
          </Table>
        </TableContainerDesktop>
        <TableContainerMobile>
          <Table>
            {generateTableHead({ isMobileView: true })}
            {generateTableBody({ isMobileView: true })}
          </Table>
        </TableContainerMobile>
      </Box>
    </Box>
  )
}

export default ReferralDetails
