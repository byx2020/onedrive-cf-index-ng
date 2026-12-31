import Head from 'next/head'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import siteConfig from '../../../config/site.config'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

import { getAuthPersonInfo, requestTokenWithAuthCode, sendTokenToServer } from '../../utils/oAuthHandler'
import { LoadingIcon } from '../../components/Loading'
import { t } from '../../i18n'

export const runtime = 'experimental-edge'

export default function OAuthStep3({ accessToken, expiryTime, refreshToken, error, description, errorUri }) {
  const router = useRouter()
  const [expiryTimeLeft, setExpiryTimeLeft] = useState(expiryTime)

  useEffect(() => {
    if (!expiryTimeLeft) return

    const intervalId = setInterval(() => {
      setExpiryTimeLeft(expiryTimeLeft - 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [expiryTimeLeft])

  const [buttonContent, setButtonContent] = useState(
    <div>
      <span>{t('oauth.storeTokens')}</span> <FontAwesomeIcon icon="key" />
    </div>
  )
  const [buttonError, setButtonError] = useState(false)

  const sendAuthTokensToServer = async () => {
    setButtonError(false)
    setButtonContent(
      <div>
        <span>{t('oauth.storingTokens')}</span> <LoadingIcon className="ml-1 inline h-4 w-4 animate-spin" />
      </div>
    )

    await sendTokenToServer(accessToken, refreshToken, expiryTime)
      .then(() => {
        setButtonError(false)
        setButtonContent(
          <div>
            <span>{t('oauth.storedGoingHome')}</span> <FontAwesomeIcon icon="check" />
          </div>
        )
        setTimeout(() => {
          router.push('/')
        }, 2000)
      })
      .catch(_ => {
        setButtonError(true)
        setButtonContent(
          <div>
            <span>{t('oauth.storeError')}</span> <FontAwesomeIcon icon="exclamation-circle" />
          </div>
        )
      })
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white dark:bg-gray-900">
      <Head>
        <title>{`${t('oauth.step3Title')} - ${siteConfig.title}`}</title>
      </Head>

      <main className="flex w-full flex-1 flex-col bg-gray-50 dark:bg-gray-800">
        <Navbar />

        <div className="mx-auto w-full max-w-5xl p-4">
          <div className="rounded bg-white p-3 dark:bg-gray-900 dark:text-gray-100">
            <div className="mx-auto w-52">
              <Image
                src="/images/fabulous-celebration.png"
                width={912}
                height={912}
                alt={t('oauth.celebrationAlt')}
                priority
              />
            </div>
            <h3 className="mb-4 text-center text-xl font-medium">{t('oauth.welcome')}</h3>

            <h3 className="mb-2 mt-4 text-lg font-medium">{t('oauth.step3Heading')}</h3>
            {error ? (
              <div>
                <p className="py-1 font-medium text-red-500">
                  <FontAwesomeIcon icon="exclamation-circle" className="mr-2" />
                  <span>{t('oauth.errorPrefix', { error })}</span>
                </p>
                <p className="my-2 whitespace-pre-line rounded border border-gray-400/20 bg-gray-50 p-2 font-mono text-sm opacity-80 dark:bg-gray-800">
                  {description}
                </p>
                {errorUri && (
                  <p>
                    {t('oauth.errorOfficialPrefix')}{' '}
                    <a
                      href={errorUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline dark:text-blue-500"
                    >
                      {t('oauth.errorOfficialLink')}
                    </a>
                    {t('oauth.errorOfficialSuffix')}
                  </p>
                )}
                <div className="mb-2 mt-6 text-right">
                  <button
                    className="rounded-lg bg-gradient-to-br from-red-500 to-orange-400 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-gradient-to-bl focus:ring-4 focus:ring-red-200 disabled:cursor-not-allowed disabled:grayscale dark:focus:ring-red-800"
                    onClick={() => {
                      router.push('/onedrive-oauth/step-1')
                    }}
                  >
                    <FontAwesomeIcon icon="arrow-left" /> <span>{t('oauth.restart')}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="py-1 font-medium">{t('oauth.success')}</p>
                <ol className="py-1">
                  {accessToken && (
                    <li>
                      <FontAwesomeIcon icon={['far', 'check-circle']} className="text-green-500" />{' '}
                      <span>
                        {t('oauth.acquiredAccessToken')}
                        <code className="font-mono text-sm opacity-80">{`${accessToken.substring(0, 60)}...`}</code>
                      </span>
                    </li>
                  )}
                  {refreshToken && (
                    <li>
                      <FontAwesomeIcon icon={['far', 'check-circle']} className="text-green-500" />{' '}
                      <span>
                        {t('oauth.acquiredRefreshToken')}
                        <code className="font-mono text-sm opacity-80">{`${refreshToken.substring(0, 60)}...`}</code>
                      </span>
                    </li>
                  )}
                </ol>

                <p className="py-1 text-sm font-medium text-teal-500">
                  <FontAwesomeIcon icon="exclamation-circle" className="mr-1" /> {t('oauth.tokenDelayNote')}
                </p>
                <p className="py-1">
                  {t('oauth.finalStep', {
                    minutes: Math.floor(expiryTimeLeft / 60),
                    seconds: expiryTimeLeft - Math.floor(expiryTimeLeft / 60) * 60,
                  })}
                </p>

                <div className="mb-2 mt-6 text-right">
                  <button
                    className={`rounded-lg bg-gradient-to-br px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-gradient-to-bl focus:ring-4 ${buttonError
                      ? 'from-red-500 to-orange-400 focus:ring-red-200 dark:focus:ring-red-800'
                      : 'from-green-500 to-teal-300 focus:ring-green-200 dark:focus:ring-green-800'
                      }`}
                    onClick={sendAuthTokensToServer}
                  >
                    {buttonContent}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export async function getServerSideProps({ query }) {
  const { authCode } = query

  console.log(authCode)

  // Return if no auth code is present
  if (!authCode) {
    return {
      props: {
        error: t('oauth.noAuthCodeError'),
        description: t('oauth.noAuthCodeDesc'),
      },
    }
  }

  let response
  try {
    response = await requestTokenWithAuthCode(authCode)
  } catch (e: any) {
    return {
      props: {
        error: t('oauth.tokenRequestFailed'),
        description: [e?.message, e?.stack].filter(Boolean).join('\n') || String(e),
      },
    }
  }

  // If error response, return invalid
  if ('error' in response) {
    return {
      props: {
        error: response.error,
        description: response.errorDescription,
        errorUri: response.errorUri,
      },
    }
  }

  const { expiryTime, accessToken, refreshToken } = response

  // verify identity of the authenticated user with the Microsoft Graph API
  const { data, status } = await getAuthPersonInfo(accessToken)
  if (status !== 200) {
    return {
      props: {
        error: t('oauth.graphNon200'),
        description: JSON.stringify(data),
      },
    }
  }
  if (data.userPrincipalName !== siteConfig.userPrincipalName) {
    return {
      props: {
        error: t('oauth.ownerMismatchError'),
        description: t('oauth.ownerMismatchDesc', { user: data.userPrincipalName }),
      },
    }
  }

  return {
    props: {
      error: null,
      expiryTime,
      accessToken,
      refreshToken,
    },
  }
}
