/** Clothes hanger drawn in currentColor, so it follows the palette tokens. */
export default function Hanger({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="140 0 148 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M213.821 33.509V26.3285C215.478 26.3285 217.097 25.8372 218.475 24.9166C219.853 23.9961 220.926 22.6878 221.56 21.157C222.194 19.6263 222.36 17.9419 222.037 16.3168C221.714 14.6918 220.916 13.1991 219.744 12.0275C218.573 10.8559 217.08 10.0581 215.455 9.73483C213.83 9.41159 212.146 9.57749 210.615 10.2116C209.084 10.8456 207.776 11.9193 206.855 13.297C205.935 14.6746 205.443 16.2943 205.443 17.9512"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M213.821 33.509L149.195 59.8377H278.446L213.821 33.509Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
