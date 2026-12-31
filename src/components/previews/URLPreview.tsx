import { useRouter } from 'next/router'

import FourOhFour from '../FourOhFour'
import Loading from '../Loading'
import { DownloadButton } from '../DownloadBtnGtoup'
import useFileContent from '../../utils/fetchOnMount'
import { DownloadBtnContainer, PreviewContainer } from './Containers'
import { t } from '../../i18n'

const parseDotUrl = (content: string): string | undefined => {
  return content
    .split('\n')
    .find(line => line.startsWith('URL='))
    ?.split('=')[1]
}

const TextPreview = ({ file }) => {
  const { asPath } = useRouter()

  const { response: content, error, validating } = useFileContent(`/api/raw?path=${asPath}`, asPath)
  if (error) {
    return (
      <PreviewContainer>
        <FourOhFour errorMsg={error} />
      </PreviewContainer>
    )
  }

  if (validating) {
    return (
      <PreviewContainer>
        <Loading loadingText={t('preview.loadingFile')} />
      </PreviewContainer>
    )
  }

  if (!content) {
    return (
      <PreviewContainer>
        <FourOhFour errorMsg={t('preview.fileEmpty')} />
      </PreviewContainer>
    )
  }

  const targetUrl = parseDotUrl(content) ?? ''

  return (
    <div>
      <PreviewContainer>
        <pre className="overflow-x-scroll p-0 text-sm md:p-3">{content}</pre>
      </PreviewContainer>
      <DownloadBtnContainer>
        <div className="flex justify-center">
          <DownloadButton
            onClickCallback={() => window.open(targetUrl)}
            btnColor="blue"
            btnText={t('preview.openUrl')}
            btnIcon="external-link-alt"
            btnTitle={targetUrl ? t('preview.openUrlWithTarget', { url: targetUrl }) : t('preview.openUrl')}
          />
        </div>
      </DownloadBtnContainer>
    </div>
  )
}

export default TextPreview
