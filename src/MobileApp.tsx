import React from 'react';
import UnifiedApp from './UnifiedApp';

/**
 * Legacy mobile entry point retired: UnifiedApp is now a single responsive
 * component across desktop and mobile viewports so resizing never unmounts
 * user state and pages never render a duplicate footer.
 */
const MobileApp: React.FC = () => <UnifiedApp />;

export default MobileApp;
