#!/bin/sh
set -eu
# Gestionar cadenas propias del despliegue.
iptables -N INDIE_INPUT 2>/dev/null || true
iptables -F INDIE_INPUT
iptables -A INDIE_INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
iptables -A INDIE_INPUT -i lo -j ACCEPT
iptables -A INDIE_INPUT -p icmp -j ACCEPT
# La lista de seguridad de la VCN restringe 22 al runner actual y al CIDR administrativo.
iptables -A INDIE_INPUT -p tcp --dport 22 -j ACCEPT
iptables -A INDIE_INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT
iptables -A INDIE_INPUT -j DROP
iptables -C INPUT -j INDIE_INPUT 2>/dev/null || iptables -I INPUT 1 -j INDIE_INPUT
# Docker publica puertos mediante FORWARD. Solo permitimos 80/443 desde Internet.
iptables -N INDIE_DOCKER 2>/dev/null || true
iptables -F INDIE_DOCKER
iptables -A INDIE_DOCKER -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
iface=$(ip -4 route show default | awk 'NR==1 {print $5}')
iptables -A INDIE_DOCKER -i "$iface" -p tcp -m conntrack --ctorigdstport 80 -j RETURN
iptables -A INDIE_DOCKER -i "$iface" -p tcp -m conntrack --ctorigdstport 443 -j RETURN
iptables -A INDIE_DOCKER -i "$iface" -j DROP
iptables -A INDIE_DOCKER -j RETURN
iptables -C DOCKER-USER -j INDIE_DOCKER 2>/dev/null || iptables -I DOCKER-USER 1 -j INDIE_DOCKER
