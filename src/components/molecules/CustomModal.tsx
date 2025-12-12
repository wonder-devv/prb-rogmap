import React, { useEffect, useState } from 'react'
import { Backdrop, Fade, Modal } from '@material-ui/core'
import { styled, MediaQueries as Mq } from '../../styles/settings/theme'
import icons from '../icons'
import Icon from '../atoms/Icon'

const BaseModal = styled(Modal)`
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2700 !important;
`

interface ICustomPaperProps {
  width?: string
  height?: string
}

const CustomPaper = styled.div<ICustomPaperProps>`
  background-color: #fff;
  box-shadow: 0px 4px 30px rgba(0, 0, 0, 0.08);
  outline: none;
  border-radius: 12px;
  width: ${(props) => props.width ?? '630px'};
  height: ${(props) => props.height ?? 'auto'};
  position: relative;
  margin-left: 2.25rem;
  margin-right: 2.25rem;
  ${Mq.sm} {
    margin-left: 0;
    margin-right: 0;
  }
`

const CloseBtnWrapper = styled.div`
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  cursor: pointer;
`

interface ICustomModalProps extends ICustomPaperProps {
  open: boolean
  onClose?: () => void
  lockOutsideClick?: boolean
  children: React.ReactElement
}

const CustomModal: React.FC<ICustomModalProps> = ({
  open,
  onClose,
  children,
  width,
  height,
  lockOutsideClick,
}) => {
  const [showModal, setShowModal] = useState(open)

  useEffect(() => {
    setShowModal(open)
    return () => {
      setShowModal(false)
    }
  }, [open])

  const handleClose = () => {
    onClose?.()
  }

  return (
    <React.Fragment>
      <Backdrop
        open={showModal}
        onClick={handleClose}
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', zIndex: 2500 }}
      />
      <BaseModal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={showModal}
        onClose={(_, reason) => {
          if (reason !== 'backdropClick' || !lockOutsideClick) {
            handleClose()
          }
        }}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          style: { backgroundColor: 'transparent' },
        }}
      >
        <Fade in={showModal}>
          <CustomPaper width={width} height={height}>
            <CloseBtnWrapper onClick={handleClose}>
              <Icon icon={icons['ic_close_btn']} ignoreWrapper height={20} />
            </CloseBtnWrapper>
            {children}
          </CustomPaper>
        </Fade>
      </BaseModal>
    </React.Fragment>
  )
}

export default CustomModal
