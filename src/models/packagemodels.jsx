// services/packageModel.js

export const createPackageModel = ({
  selectedSubTypes,
  configList,
  visitType,
  spId,
}) => {
  if (!selectedSubTypes || selectedSubTypes.length === 0) return [];

  const payload = [];

  selectedSubTypes.forEach(subtypeName => {
    const combos = configList[subtypeName] || [];

    combos.forEach(data => {
      payload.push({
        package_name: data.packageName,
        session_time: String(data.duration),
        session_frequency: data.frequency,
        rate: Number(data.basePrice),
        discount: Number(data.discount) || 0,
        visittype: visitType,
        sp_id: spId,
        service_type_id: data.service_type_id || 0,
        service_subtype_id: data.service_subtype_id || 0,
        package_price: Number(data.total),
      });
    });
  });
  console.log("createPackageModel payload:", payload);
  return payload; 
};




// packageModel.js

/**
 * Builds the payload array for updating service packages.
 * The API expects an array of package objects with these fields:
 *  - service_package_id
 *  - service_package_name
 *  - sp_id
 *  - session_time
 *  - session_frequency
 *  - rate
 *  - discount
 *  - visittype
 *  - service_type_id
 *  - service_subtype_id
 * 
 * @param {object} packageData - The package data to update.
 * @returns {Array<object>} Array with one package object for update.
 */
export const buildUpdatePackagePayload = (packageData) => {
  if (!packageData || !packageData.service_package_id) {
    throw new Error("Missing service_package_id in packageData");
  }

  return [
    {
      service_package_id: packageData.service_package_id,
      service_package_name: packageData.service_package_name,
      sp_id: packageData.sp_id,
      session_time: packageData.session_time,
      session_frequency: packageData.session_frequency,
      rate: Number(packageData.rate) || 0,
      discount: Number(packageData.discount) || 0,
      visittype: packageData.visittype,
      service_type_id: packageData.service_type_id,
      service_subtype_id: packageData.service_subtype_id,
       package_price: Number(packageData.package_price) || 0,
    },
  ];
};
