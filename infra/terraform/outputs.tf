output "public_ip" { value = oci_core_instance.indie.public_ip }
output "url" { value = "https://${oci_core_instance.indie.public_ip}" }
