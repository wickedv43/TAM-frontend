import { ErrorBoundary } from 'react-error-boundary'

export const ErrorProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ErrorBoundary
      fallbackRender={() => <ErrorContent />}
      onError={(error, errorInfo) => {
        console.error(error, errorInfo)
      }}
    >
      {children}
    </ErrorBoundary>
  )
}

const ErrorContent = () => {
  const reloadPage = () => {
    window.location.href = '/'
  }

  return (
    <div className="full-viewport bg-white-00 relative">
      <div className="flex h-full w-full flex-col items-center justify-center">
        <div className="absolute left-1/2 flex h-full w-full -translate-x-1/2 flex-col items-center justify-center">
          <p className="text-black-00/80 mb-2 text-xl leading-6 font-medium">something went wrong</p>
          <p className="text-black-00/50 text-base leading-5">try to reload the page</p>
        </div>

        <div className="absolute bottom-0 w-full px-6 pb-10">
          <button onClick={reloadPage}>reload</button>
        </div>
      </div>
    </div>
  )
}
