import {
  Box as ChakraBox,
  Button as ChakraButton,
  Flex as ChakraFlex,
  Image as ChakraImage,
  Link as ChakraLink,
  Text as ChakraText,
  forwardRef,
} from '@chakra-ui/react'

export const Box = ChakraBox
export const Button = ChakraButton
export const Flex = ChakraFlex
export const Image = ChakraImage
export const Link = ChakraLink
export const Text = forwardRef((props: any, textRef) => {
  return <ChakraText as="div" ref={textRef} {...props} />
})
