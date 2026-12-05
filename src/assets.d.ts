declare module '*.less' {}

declare module '*.jpg' {
  const url: string
  export default url
}
