import { IconSearch } from '../../icons'
import { Input, type Props as InputProps } from './Input'

type Props = Omit<InputProps, 'leadingIcon'>

export function SearchField(props: Props) {
  return <Input {...props} leadingIcon={<IconSearch size={16} />} />
}
