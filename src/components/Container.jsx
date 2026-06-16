export const Container = ({children, clasName}) => {
  return (
    <div className={`max-w-[80rem] mx-auto px-5 md:px-10 lg:px-15 ${clasName || ""}`}>
    {children}
    </div>
  )
}
