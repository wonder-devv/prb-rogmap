import React, { useContext, useState } from 'react'
import { Flex, Image, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import CustomModal from './CustomModal'
import { useTheme } from '../../hooks/useTheme'
import Button from '../atoms/Button'
import { SetState } from '../../types/aliases'
import {
  CardColorSelectGold,
  CardColorSelectRose,
  CardColorSelectSilver,
  CardColorSelectBlack,
} from '../../images'
import { motion } from 'framer-motion'
import { ImageProps } from '@chakra-ui/react'
import { setCardColor } from '../../utils/api'
import { AuthContext } from '../../contexts/AuthContext'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { PremiumCardColors } from '../../types/vitalStats'
import { InputProps } from '@chakra-ui/react'

const cardColors: Record<string, string> = {
  gold: 'Gold',
  rose: 'Rose Gold',
  silver: 'Silver',
  black: 'Black',
}

const cardImages: Record<string, string> = {
  gold: CardColorSelectGold,
  rose: CardColorSelectRose,
  silver: CardColorSelectSilver,
  black: CardColorSelectBlack,
}
interface ISocialShareModalProps {
  open: boolean
  setShowModal: SetState<boolean>
  setShowErrorModal: SetState<boolean>
  setIsLoading: SetState<boolean>
  shareCount?: number
  showCardColorSelect: boolean
}

interface IRadioInputProps extends InputProps {
  disabled?: boolean
  name?: string
  label: string
  checked?: boolean
}

const CardImage: React.FC<ImageProps> = React.memo(
  ({ src, onClick, children, ...rest }) => (
    <motion.div whileHover={{ scale: 1.25 }} style={{ cursor: 'pointer', alignSelf: 'center' }}>
      <Image width="80px" height="71px" src={src} onClick={onClick} {...rest} />
    </motion.div>
  ),
  (prev, next) => prev.src === next.src,
)

const RadioInput: React.FC<IRadioInputProps> = ({ disabled, checked, label, ...flexProps }) => {
  const iconType = !!disabled && !checked ? 'disabled' : !!checked ? 'checked' : 'unchecked'
  const { colors, fonts } = useTheme()
  return (
    <Flex alignItems="center" mb={3} {...flexProps}>
      <Icon icon={icons[`ic_radio_${iconType}`]} ignoreWrapper height={20} />
      <Text
        fontSize="20px"
        ml={1}
        style={{ cursor: 'pointer' }}
        color={colors.header}
        fontFamily={fonts.secondary_book}
      >
        {label}
      </Text>
    </Flex>
  )
}

interface CardColorOptionProps extends ImageProps {
  color: PremiumCardColors
  selectedColor?: PremiumCardColors
  setSelectedColor: SetState<PremiumCardColors | undefined>
}

const CardColorOption: React.FC<CardColorOptionProps> = ({
  color,
  selectedColor,
  setSelectedColor,
  ...imageProps
}) => (
  <Flex flexDirection="column">
    <RadioInput
      checked={selectedColor === color}
      disabled={!!selectedColor}
      onClick={() => setSelectedColor(color)}
      name={color}
      label={cardColors[color]}
    />
    <CardImage src={cardImages[color]} onClick={() => setSelectedColor(color)} {...imageProps} />
  </Flex>
)

const SocialShareModal: React.FC<ISocialShareModalProps> = ({
  open,
  setShowModal,
  setShowErrorModal,
  setIsLoading,
  shareCount = 0,
  showCardColorSelect,
}) => {
  const [selectedColor, setSelectedColor] = useState<PremiumCardColors>()
  const [selectedColorSuccess, setSelectedColorSuccess] = useState(false)
  const { vitalStats, setVitalStats } = useContext(CurrentUserContext)
  const { logout } = useContext(AuthContext)
  const { fonts, fontSizes } = useTheme()

  const closeModal = (hasError?: boolean) => {
    setShowModal(false)
    if (!!hasError) {
      setSelectedColor(undefined)
      setShowErrorModal(true)
    }
  }

  const selectCardColor = async () => {
    if (!!selectedColor) {
      setIsLoading(true)
      try {
        const setCardColorResponse = await setCardColor(selectedColor)
        if (setCardColorResponse.status === 401) {
          logout()
        } else if (setCardColorResponse.status === 200) {
          setVitalStats({
            ...vitalStats!,
            preferredCardColor: selectedColor,
          })
          setIsLoading(false)
          setSelectedColorSuccess(true)
        } else {
          setIsLoading(false)
          closeModal(true)
        }
      } catch (err) {
        setIsLoading(false)
        closeModal(true)
      }
    }
  }

  return (
    <CustomModal open={open} onClose={closeModal} width="620px" height="auto">
      <Flex flexDirection="column" alignItems="center" my={6}>
        {selectedColorSuccess ? (
          <>
            <Icon icon={icons['ic_check_large_bg']} ignoreWrapper />
            <Text
              textAlign="center"
              fontFamily={fonts.primary}
              fontSize={[fontSizes[0], fontSizes[1], fontSizes[2]]}
              my={4}
              maxWidth={250}
            >
              Great choice!
            </Text>

            <Text
              textAlign="center"
              fontFamily={fonts.secondary_book}
              fontSize={[fontSizes[0], fontSizes[1], fontSizes[2]]}
              mb={3}
              maxWidth={250}
            >
              We will send you your
            </Text>
            <Text
              textAlign="center"
              fontFamily={fonts.secondary_book}
              fontSize={[fontSizes[0], fontSizes[1], fontSizes[2]]}
              mb={3}
              maxWidth={250}
            >
              {cardColors[selectedColor!]} VITAL Card
            </Text>
            <Text
              textAlign="center"
              fontFamily={fonts.secondary_book}
              fontSize={[fontSizes[0], fontSizes[1], fontSizes[2]]}
              mb={3}
              maxWidth={280}
            >
              once we have you set up on the VITAL Card App after Beta testing.
            </Text>
          </>
        ) : showCardColorSelect ? (
          <>
            <Icon icon={icons['ic_unlock_large_bg']} ignoreWrapper />
            <Text
              textAlign="center"
              fontFamily={fonts.primary}
              fontSize="16px"
              my={4}
              maxWidth={250}
            >
              Premium card colors unlocked!!
            </Text>

            <Text
              textAlign="center"
              fontFamily={fonts.secondary_book}
              fontSize={fontSizes[0]}
              mb={3}
              maxWidth={250}
            >
              You unlocked a free metallic card in our premium card colors. Choose your favorite.
            </Text>
            <Flex
              width={['80%', '55%', '50%']}
              justifyContent="space-evenly"
              mb="20px"
              alignItems="center"
            >
              <Flex flexDirection="column" flex={[0.6, 0.5]}>
                <CardColorOption
                  color="gold"
                  mb={3}
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                />
                <CardColorOption
                  color="silver"
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                />
              </Flex>
              <Flex flexDirection="column">
                <CardColorOption
                  color="rose"
                  mb={3}
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                />
                <CardColorOption
                  color="black"
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                />
              </Flex>
            </Flex>
          </>
        ) : (
          <>
            <Icon icon={icons['ic_check_large']} ignoreWrapper height={57} />
            <Text
              textAlign="center"
              fontFamily={fonts.primary}
              fontSize={fontSizes[1]}
              my={4}
              py={2}
              maxWidth={250}
            >
              Social media share success!
            </Text>

            <Text
              textAlign="center"
              fontFamily={fonts.secondary_book}
              fontSize={fontSizes[0]}
              mb={4}
              pb={2}
              maxWidth={275}
            >
              {shareCount >= 2
                ? 'You have unlocked premium card colors!'
                : 'Share again on a different platform to unlock premium card colors.'}
            </Text>
          </>
        )}
        <Button
          mx="auto"
          maxWidth={142}
          maxHeight={42}
          mt="4px"
          onClick={
            showCardColorSelect && !selectedColorSuccess ? selectCardColor : () => closeModal(false)
          }
        >
          <Text fontSize={fontSizes[0]}>
            {showCardColorSelect && !selectedColorSuccess ? 'Confirm' : 'Ok'}
          </Text>
        </Button>
      </Flex>
    </CustomModal>
  )
}

export default SocialShareModal
