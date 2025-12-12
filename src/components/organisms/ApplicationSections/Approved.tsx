import React, { useContext, useEffect } from 'react'
import { ApplicationContext } from '../../../contexts/ApplicationContext'
import ApplicationSection from '../../templates/ApplicationSection'
import ApplicationSectionHeader from '../../molecules/ApplicationSectionHeader'
import ApplicationApprovedSection from '../../organisms/ApplicationApprovedSection'
import KeepPlaidBankModal from '../../molecules/KeepPlaidBankModal'
import ReactGA from 'react-ga'

const Approved: React.FC = () => {
  const {
    formData,
    ApprovedOfferRef,
    setShowBackButton,
    BankDataRef,
    showKeepPlaidBankModal,
    MemberDataRef,
  } = useContext(ApplicationContext)

  useEffect(() => {
    ReactGA.event({
      category: 'Credit Application',
      label: 'Approved',
      action: 'Click',
    })
  }, [])
  
  useEffect(() => {
    setShowBackButton(false)
  }, [setShowBackButton])

  return (
    <ApplicationSection onSubmitText="" onSubmit={() => {}} hideButton>
      <ApplicationSectionHeader
        title="You are approved for VITAL Card!"
        animateCheck={null}
        //zIndex 2600 is necessary to keep title rendered and visible above the backdrop when showing the
        //"Do you want to keep this bank account selected" Modal
        style={{ zIndex: 2600 }}
        fontSize={['30px', '36px']}
      />
      <ApplicationApprovedSection
        formData={formData}
        offerAmount={ApprovedOfferRef.current}
        isMemberActive={MemberDataRef.current?.isActive}
      />
      {!!BankDataRef.current ? (
        <KeepPlaidBankModal
          bankData={BankDataRef.current!}
          open={showKeepPlaidBankModal}
          MembersId={MemberDataRef.current?.usersId}
        />
      ) : null}
    </ApplicationSection>
  )
}

export default Approved
