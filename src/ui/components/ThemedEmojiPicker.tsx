import { BaseEmoji, Picker } from 'emoji-mart'
import 'emoji-mart/css/emoji-mart.css'
import { useAppSelector } from '../../store/hooks'
import { selectMode } from '../../store/themeSlice'

type Props = {
  onClick: (emoji: BaseEmoji, event: React.MouseEvent) => void
}

export default function ThemedEmojiPicker(props: Props) {
  const mode = useAppSelector(selectMode)

  return (
    <Picker
      theme={mode}
      showPreview={false}
      showSkinTones={false}
      onClick={props.onClick}
      color="primary"
    />
  )
}

