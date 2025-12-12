import { Flex } from '../../elements'
import { FlexProps, forwardRef } from '@chakra-ui/react'
import { MediaQueries as Mq } from '../../../styles/settings'
interface WrapperProps extends FlexProps {
  ref?: React.RefObject<HTMLDivElement>
}

const HomepageSectionWrapper: React.FC<WrapperProps> = forwardRef(({ children, ...rest }, ref) => (
  <Flex
    flexDirection="column"
    sx={{
      position: 'relative',
      height: '100%',
      [Mq.md]: {
        marginTop: 0,
      },
    }}
    mt={[6, 6, 6, 6, 6, 0]}
    ref={ref}
    {...rest}
  >
    {children}
  </Flex>
))

export default HomepageSectionWrapper
