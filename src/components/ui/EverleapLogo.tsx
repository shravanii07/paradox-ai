export const EverleapLogo: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <img
            src="/logo.svg"
            alt="Everleap Logo"
            className={className}
            style={{ height: '32px', width: 'auto' }} // Default size matching h-8, but overridable by className
        />
    );
};
